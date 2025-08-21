import "reflect-metadata"
import { DataSource } from "typeorm"
import { Cars } from "./entity/Product"
import * as  dotenv from 'dotenv';
import { Makes_Models } from "./entity/Makes";
import { Admin } from "./entity/Admin";
import { Test } from "./entity/Test";
import { Orders } from "./entity/Order";
dotenv.config()

export const AppDataSource = new DataSource({
    type: "postgres",
    url: process.env.DB_ADDRESS,
    synchronize: process.env.NODE_ENV === 'production' ? false : true, 
    // logging: process.env.NODE_ENV !== 'production',
    // synchronize: true,
    logging: false,
    entities: [Cars, Makes_Models, Admin, Test, Orders],
    migrations: [],
    subscribers: [],  
    ssl: true,
   
})