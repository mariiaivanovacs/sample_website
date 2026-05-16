import { Test, TestingModule } from '@nestjs/testing';
import { AppResolver } from './app.resolver';
import { AppService } from './app.service';
import { AuthGuard } from './guards/auth.gaurd';

describe('AppResolver', () =>
{
  let appResolver: AppResolver;
  const appService = {
    getUsers: jest.fn().mockResolvedValue([]),
  };

  beforeEach(async () =>
  {
    const app: TestingModule = await Test.createTestingModule({
      providers: [
        AppResolver,
        {
          provide: AppService,
          useValue: appService,
        },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: jest.fn(() => true) })
      .compile();

    appResolver = app.get<AppResolver>(AppResolver);
  });

  describe('getUsers', () =>
  {
    it('returns users from the app service', async () =>
    {
      await expect(appResolver.getUsers()).resolves.toEqual([]);
      expect(appService.getUsers).toHaveBeenCalled();
    });
  });
});
