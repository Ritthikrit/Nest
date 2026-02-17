import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World! HELLO HELLO';
  }

  getName(): string {
    return "Ritthikrit Tosakul";
  }

  getJson(): any {
    return {
      name: "Ritthikrit",
      lastName: "Tosakul",
      age: 19
    }
  }
}
