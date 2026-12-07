import { Resend } from "resend";

/**
 * 邮件发送服务（Resend）。
 * 需要环境变量 RESEND_API_KEY；未配置时静默跳过（不阻断业务流程）。
 */

let client: Resend | null | undefined;

function getClient(): Resend | null {
  if (client !== undefined) return client;
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    client = null;
    return null;
  }
  client = new Resend(key);
  return client;
}

const FROM = "Hey AI Hub <support@heyaihub.com>";

export async function sendWelcomeEmail(email: string): Promise<boolean> {
  const resend = getClient();
  if (!resend) {
    console.warn("[email] RESEND_API_KEY not set, skipping welcome email");
    return false;
  }

  try {
    // Resend SDK 不会 throw，错误通过 { error } 返回，必须显式检查
    const { error } = await resend.emails.send({
      from: FROM,
      to: email,
      subject: "欢迎订阅 Hey AI Hub 周报 🎉",
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 24px;">
          <div style="font-size: 20px; font-weight: 700; color: #0b5fff; margin-bottom: 8px;">Hey AI Hub</div>
          <p style="color: #374151; line-height: 1.6;">你好！</p>
          <p style="color: #374151; line-height: 1.6;">
            你已成功订阅 <strong>Hey AI Hub 周报</strong>。每周我们会把精选的 AI 工具
            新动态、评测与对比发送到你的邮箱：
          </p>
          <p style="color: #6b7280; font-size: 14px; line-height: 1.6;">
            取消订阅只需一键：打开任意一封周报，点击底部的"Unsubscribe"链接即可。
          </p>
          <p style="margin-top: 24px;">
            <a href="https://heyaihub.com/" style="display: inline-block; padding: 10px 20px; background: #0b5fff; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 500;">浏览工具目录 →</a>
          </p>
          <p style="color: #9ca3af; font-size: 12px; margin-top: 32px;">
            © Hey AI Hub · <a href="https://heyaihub.com/privacy" style="color: #9ca3af;">隐私政策</a> · <a href="https://heyaihub.com/terms" style="color: #9ca3af;">服务条款</a>
          </p>
        </div>
      `,
    });
    if (error) {
      console.error("[email] welcome email failed:", error);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[email] welcome email failed:", err);
    return false;
  }
}

/** 批量发送（供未来周报定时任务使用） */
export async function sendBulkEmail(
  recipients: string[],
  subject: string,
  html: string
): Promise<{ sent: number; failed: number }> {
  const resend = getClient();
  if (!resend) return { sent: 0, failed: recipients.length };

  let sent = 0, failed = 0;
  // Resend 限制：每批最多 1000 个收件人
  for (let i = 0; i < recipients.length; i += 100) {
    const chunk = recipients.slice(i, i + 100);
    try {
      const { error } = await resend.emails.send({
        from: FROM,
        to: chunk,
        subject,
        html,
      });
      if (error) throw error;
      sent += chunk.length;
    } catch (err) {
      console.error(`[email] bulk chunk failed (${i}-${i + chunk.length}):`, err);
      failed += chunk.length;
    }
  }
  return { sent, failed };
}
