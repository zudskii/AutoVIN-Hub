import { BaseEntity, Column, CreateDateColumn, Entity, JoinColumn, ManyToMany, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Cars } from "./Product";

export enum PaymentMethod {
    PAYPAL = 'PAYPAL',
    MASTERCARD = 'MASTERCARD',
    VISA = 'VISA',
    AMEX = 'AMEX',
    DISCOVER = "DISCOVER",
    OTHER = "Other",
    NULL = '',
    // Add more payment methods as needed
}

export enum HiddenFromWeb {
    AUCHISTORY = "Auchistory",
    CHECKEDVIN = "Checkedvin",
    DAMAGEDCARVIN = "Damagedcarvin",
    VEHICLEREAD = "Vehicleread",
    CALIFORNIAVINCHECK = "Californiavincheck",
    NULL = "",
}

export enum PaymentStatus {
    SUCCESS = "success",
    PENDING = "pending",
    FAILED = "failed",
    NULL = ""
}

@Entity()
export class Orders extends BaseEntity {

    @PrimaryGeneratedColumn("uuid")
    id: number;

    @Column({ nullable: true })
    email: string;

    @Column({ nullable: true })
    ip_address: string;

    @Column({ nullable: true })
    phone: string;

    @Column({
        type: "enum",
        enum: HiddenFromWeb,
        default: HiddenFromWeb.NULL,
    })
    hidden_from: HiddenFromWeb;

    @CreateDateColumn({ nullable: true })
    createdAt: string;

    @Column({
        type: "enum",
        enum: PaymentStatus,
        default: PaymentStatus.NULL
    })
    payment_status: PaymentStatus;

    @Column({ nullable: true })
    payment_failed_reason: string;

    @Column({
        type: 'enum',
        enum: PaymentMethod,
        default: PaymentMethod.NULL, // Set a default value if needed
    })
    pay_from: PaymentMethod;

    @Column({ nullable: true })
    last_digits: string;

    @Column({ nullable: true })
    gross_amount: string;

    @Column({ nullable: true })
    paypal_fee: string;

    @Column({ nullable: true })
    net_amount: string;

    @Column({ nullable: true })
    payer_name: string;

    @ManyToOne(() => Cars, cars => cars.order, { nullable: true })
    hidden_car: Cars;
}