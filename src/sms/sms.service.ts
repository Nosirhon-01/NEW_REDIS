import { Injectable, HttpException } from '@nestjs/common';

@Injectable()
export class SmsService {
  private readonly ESKIZ_URL = 'https://notify.eskiz.uz/api/message/sms/send';

  async sendSms(phone: string, text: string) {
    try {
      const response = await fetch(this.ESKIZ_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.ESKIZ_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile_phone: phone.replace('+', ''),
          message: text,
          from: '4546',
        }),
      });

      if (!response.ok) {
        throw new Error(`SMS provider responded with ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      throw new HttpException(
        'SMS yuborishda xatolik',
        500,
      );
    }
  }
}
