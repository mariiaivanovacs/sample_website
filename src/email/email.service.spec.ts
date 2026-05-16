import { Test, TestingModule } from '@nestjs/testing';
import { MailerService } from '@nestjs-modules/mailer';
import { EmailService } from './email.service';

describe('EmailService', () => {
  let service: EmailService;
  const mailerService = {
    sendMail: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmailService,
        {
          provide: MailerService,
          useValue: mailerService,
        },
      ],
    }).compile();

    service = module.get<EmailService>(EmailService);
    mailerService.sendMail.mockClear();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('passes mail options to the mailer', async () => {
    await service.sendMail({
      email: 'test@example.com',
      subject: 'Welcome',
      template: './activation-mail',
      name: 'Test User',
      activationCode: '1234',
    });

    expect(mailerService.sendMail).toHaveBeenCalledWith({
      to: 'test@example.com',
      subject: 'Welcome',
      template: './activation-mail',
      context: {
        name: 'Test User',
        activationCode: '1234',
      },
    });
  });
});
