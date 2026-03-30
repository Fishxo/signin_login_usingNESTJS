import { Injectable } from '@nestjs/common';
import {Pool} from 'pg';
import 'dotenv/config';

@Injectable()
export class UsersService {
private pool = new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    database: process.env.DB_NAME, 
    password: process.env.DB_PASS,
    port : process.env.DB_PORT,
});
 async signup( name:string, email:string, password:string){
    const client = await this.pool.connect();
    try{
        const query = 'INSERT INTO "user" (name,email,password) VALUES ($1, $2, $3) RETURNING *';
        const values = [name,email,password];
        const result = await client.query(query,values);
       
        const test = await this.pool.query('SELECT NOW()');
       console.log(test.rows); 
        return result.rows[0]
    }finally{
        client.release();
    }
 }
 //fetching the all users from db
 async getAlluser(){
    const client = await this.pool.connect();
    try{
        const result = await client.query('SELECT * FROM "user"');
        return result.rows;
    }finally{
        client.release();
    }
 }
 //fetcing one user using their email
 async getUserByEmail(email: string) {
    const client = await this.pool.connect();
    try {
        const result = await client.query('SELECT * FROM "user" WHERE email = $1', [email]);
        return result.rows[0]; // return the first matching user
    } finally {
        client.release();
    }
}
async login(email: string, password: string) {
    const client = await this.pool.connect();
    try {
        const result = await client.query('SELECT * FROM "user" WHERE email = $1', [email]);
        const user = result.rows[0];
        if (!user) return { error: 'User not found' };
                if (user.password !== password) {
            return { error: 'Invalid password' };
        }
        return { message: 'Login successful', user };
    } finally {
        client.release();
    }
}

async updateUser(email:string, name?:string, password?:string){
 const client = await this.pool.connect();
 try{
    //fetching thr existing user
    const userRS = await client.query('SELECT * FROM "user" WHERE email=$1',[email]);
    const user = userRS.rows[0];
    if(!user) return {error: 'user not found'};

    //update fields only if provided
    const newName = name || user.name;
    const newPass = password || user.password;

    const updateQuery = `
    UPDATE "user"
    SET name=$1, password=$2
    WHERE email=$3
    RETURNING *
    `;
    const values = [newName, newPass ,email];
    const res = await client.query(updateQuery, values);
    return {message :'user updated', user:res.rows[0]}
    
 }finally{
    client.release();
 }
}
async deleteUser(email: string) {
    const client = await this.pool.connect();
    try {
        // Check if user exists
        const userRS = await client.query('SELECT * FROM "user" WHERE email=$1', [email]);
        const user = userRS.rows[0];
        if (!user) return { error: 'user not found' };

        // Delete the user
        await client.query('DELETE FROM "user" WHERE email=$1', [email]);
        return { message: `User with email ${email} deleted` };
    } finally {
        client.release();
    }
}
}
