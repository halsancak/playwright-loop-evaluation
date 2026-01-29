export class LoginHelper {
  constructor(page) {
    this.page = page;
    this.credentials = {
      email: 'admin',
      password: 'password123'
    };
  }

  async login() {
    await this.page.goto('/', { waitUntil: 'networkidle' });
    
    // Wait for login form to be visible
    await this.page.waitForSelector('input[type="text"], input[type="email"]', { timeout: 10000 });
    
    // Fill in login credentials
    await this.page.fill('input[type="text"], input[type="email"]', this.credentials.email);
    await this.page.fill('input[type="password"]', this.credentials.password);
    
    // Submit the login form
    await this.page.click('button[type="submit"]');
    
    // Wait for navigation after login
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
  }
}
