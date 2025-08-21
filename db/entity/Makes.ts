import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";



@Entity()
export class Makes_Models extends BaseEntity {
    @PrimaryGeneratedColumn("uuid")
    id?: number;

    @Column()
    type?: string;

    @Column()
    type_translated?: string;

    @Column()
    make?: string;

    @Column()
    model?: string;
}

