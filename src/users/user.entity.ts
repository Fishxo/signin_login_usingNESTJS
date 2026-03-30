import { Entity,Column,PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class user{
    
     @PrimaryGeneratedColumn()
    id:Number;

    @Column()
    name:string;

    @Column({unique:true})
    email:string;

    @Column()
    passwrod:string;
}


