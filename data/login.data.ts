export type Credentials = {
  email: string;
  password: string;
};

export const validUser: Credentials = {
  email: 'test.user@example.com',
  password: 'Test1234!'
};

export const invalidLoginCases: ReadonlyArray<{ title: string; credentials: Credentials; expectedError: string }> = [
  {
    title: 'an email without a domain',
    credentials: { email: 'test.user', password: validUser.password },
    expectedError: 'Please enter a valid email address'
  },
  {
    title: 'a password shorter than 8 characters',
    credentials: { email: validUser.email, password: 'Test12' },
    expectedError: 'Please enter at least 8 characters'
  }
];
