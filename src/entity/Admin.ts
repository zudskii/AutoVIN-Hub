import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Admin extends BaseEntity {
    @PrimaryGeneratedColumn("uuid")
    id: number;

    @Column({ unique: true })
    user_name!: string;

    @Column()
    last_name: string;

    @Column()
    first_name: string;

    @Column({ unique: true })
    email!: string;

    @Column()
    password!: string;

    @Column({ nullable: true })
    phone: string;

    @Column({ default: false })
    isAdmin: boolean;

    @Column({ default: false })
    verified_user: boolean;

    @Column("json", { nullable: true })
    ip_address: Object;

    @Column({ nullable: true })
    imgName: string;
}