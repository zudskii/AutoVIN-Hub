import "reflect-metadata"
import { DataSource } from "typeorm"
import { Orders } from "./entity/Order";
import { Cars } from "./entity/Product"
import * as  dotenv from 'dotenv';
import { Makes_Models } from "./entity/Makes";
import { Admin } from "./entity/Admin";
import { Test } from "./entity/Test";


dotenv.config();

const AppDataSource = new DataSource({
    type: "postgres",
    url: process.env.DB_ADDRESS,
    synchronize: true,
    database: "vinhistory",
    logging: false,
    entities: [Cars, Makes_Models, Admin, Test, Orders],
    subscribers: [],
    ssl:true
 
})

const AppDataSourceNew = new DataSource({
    type: "postgres",
    url: process.env.DB_ADDRESS_NEW,
    schema:"vinhistory",
    synchronize: false,
    logging: false,
    entities: [Cars, Makes_Models, Admin, Test, Orders],
    subscribers: [],
    ssl:true
 
})

export const getDBConnection2 = async (): Promise<DataSource> => {
    if (!AppDataSourceNew.isInitialized) {
        console.log("db Connected!")
        await AppDataSourceNew.initialize();
        // await AppDataSource.runMigrations({transaction : 'all'});
    }
    return AppDataSourceNew;
};

export const getDBConnection = async (): Promise<DataSource> => {
    if (!AppDataSource.isInitialized) {
        console.log("db Connected!")
        await AppDataSource.initialize();
        // await AppDataSource.runMigrations({transaction : 'all'});
    }
    return AppDataSource;
};