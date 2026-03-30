import { Body, Controller, Post,Get,Query,Delete } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService){}

    @Post('signup')
    async signup(@Body() body: {name:string; email:string; password: string}){
        return this.usersService.signup(body.name, body.email, body.password);
    }
    @Get('getAll')
    async getAlluser(){
        return this.usersService.getAlluser();
    }
    //finding specifice 
    @Get('find')  // new GET endpoint
    async findUser(@Query('email') email: string) {
        return this.usersService.getUserByEmail(email);
    }
    //making a login logic
    @Post('login')
async login(@Body() body: {email: string; password: string}) {
    return this.usersService.login(body.email, body.password);
}
//making the update logic
   @Post('updateUser')
   async update(@Body() body:{email:string; name?: string; password?: string}) {
    return this.usersService.updateUser(body.email, body.name, body.password);
   }
   //deleting user 
   @Delete('delete')
async deleteUser(@Query('email') email: string) {
    return this.usersService.deleteUser(email);
}
    
}
