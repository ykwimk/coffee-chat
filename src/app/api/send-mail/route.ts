import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { isValidEmail } from '@/lib/utils';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const isText = (value: unknown, maxLength: number): value is string =>
  typeof value === 'string' && value.length <= maxLength;

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return NextResponse.json(
      { ok: false, error: '잘못된 요청입니다.' },
      { status: 415 },
    );
  }

  const body = await request.json().catch(() => null);
  const {
    name,
    phone = '',
    email,
    message = '',
    selectedDate,
    selectedTime,
  } = body ?? {};

  if (
    !isText(name, 100) ||
    !name.trim() ||
    !isText(email, 254) ||
    !isValidEmail(email) ||
    !isText(phone, 20) ||
    !isText(message, 2000) ||
    !isText(selectedDate, 30) ||
    !selectedDate.trim() ||
    !isText(selectedTime, 5) ||
    !/^\d{2}:\d{2}$/.test(selectedTime)
  ) {
    return NextResponse.json(
      { ok: false, error: '입력값을 확인해주세요.' },
      { status: 400 },
    );
  }

  try {
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.RECEIVER_EMAIL,
      replyTo: email,
      subject: `[커피챗 신청] ${name}님의 신청`,
      text: `
        📅 신청 날짜: ${selectedDate}
        🕒 신청 시간: ${selectedTime}

        👤 이름: ${name}
        📧 이메일: ${email}
        📞 전화번호: ${phone || '입력되지 않음'}

        📝 하고 싶은 말:
        ${message || '없음'}
      `,
    };

    await new Promise((resolve, reject) => {
      transporter.sendMail(mailOptions, (err, info) => {
        if (err) {
          console.error(err);
          reject(err);
        } else {
          console.log(info);
          resolve(info);
        }
      });
    });

    return NextResponse.json({
      success: '이메일이 성공적으로 전송되었습니다!',
    });
  } catch (error) {
    console.error('메일 전송 오류:', error);
    return NextResponse.json(
      {
        ok: false,
        error: '이메일 전송에 실패했습니다.',
      },
      { status: 500 },
    );
  }
}
