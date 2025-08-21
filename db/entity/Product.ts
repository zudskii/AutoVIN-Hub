import { BaseEntity, Column, CreateDateColumn, Entity, Index, JoinColumn, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Orders } from './Order';
//entity of Product cars
@Entity()
@Index("indx_vin", ["vin"])
@Index("indx_lot", ["lot"])
@Index('idx_car_hidden', ['car_hidden'], { where: "car_hidden IS NULL OR car_hidden = 'false'" })
@Index('idx_car_hidden_vin', ['vin'], { where: "car_hidden IS NULL OR car_hidden = 'false'" })
@Index('idx_car_hidden_lot', ['lot'], { where: "car_hidden IS NULL OR car_hidden = 'false'" })
export class Cars extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id?: number;

  @Column({nullable:true})
  has_video?: boolean;

  @Column({nullable:true})
  has_360_view?: boolean ;

  @Column({ nullable: true })
  see_price_trans?: string ;

  @Column({ nullable: true })
  language?: string ; 

  @Column({ nullable: true })
  name?: string ;

  @Column({ nullable: true })
  tag?: string ;

  @Column({ nullable: true })
  lot?: string ;

  @Column({ nullable: true ,unique:true})
  vin?: string ;

  @Column({ nullable: true })
  body_style?: string ;

  @Column({ nullable: true })
  drive_type?: string ;

  @Column({ nullable: true })
  odometer?: number  ;

  @Column({ nullable: true })
  odometer_to_string?: string ;

  @Column({ nullable: true })
  odometer_substr?: number   ;

  @Column({ nullable: true })
  odometer_km_substr?: number  ;

  @Column({ nullable: true })
  location?: string ;

  @Column({ nullable: true })
  sale_document?: string ;

  @Column({ nullable: true })
  sale_document_state?: string ;

  @Column({ nullable: true })
  sale_document_split?: string ;

  @Column({ nullable: true })
  loss_type?: string ;

  @Column({ nullable: true })
  primary_damage?: string ;

  @Column({ nullable: true })
  secondary_damage?: string  ;

  @Column({ nullable: true })
  key_type?: string ;

  @Column({ nullable: true })
  model?: string ;
   
  @CreateDateColumn({nullable:true})
  createdAt?:string ;

  @Column({ nullable: true })
  car_age?: string ;

  @Column({ nullable: true })
  makes?: string ;

  @Column({ nullable: true })
  start_code?: string ;

  @Column({ nullable: true })
  prebid_close_time?: string ;

  @Column({ nullable: true })
  time_left?: number ;

  @Column({ nullable: true })
  time_left_formatted?: number ;

  @Column({ nullable: true })
  prebid_price?: string ;

  @Column({ nullable: true })
  final_bid?: string ;

  @Column({ nullable: true })
  final_bid_formatted?: string ;

  @Column({ nullable: true })
  need_login?: number  ;

  @Column({ nullable: true })
  buy_now_price?: string ;

  @Column({nullable:true,default:false})
  by_admin?:boolean;

  @Column({ nullable: true })
  status?: number ;

  @Column({ nullable: true })
  engine?: string ;

  @Column({ nullable: true })
  fuel_type?: string ;


  @Column({default:false})
  car_hidden?: boolean ;

  @Column({nullable:true})
  car_restore?:string ;

  @Column({ nullable: true })
  cylinder?: string ;
  
  @Column({ nullable: true })
  transmission?: string ;

  @Column({ nullable: true })
  folder_name?: string ;
  
  @OneToMany(() => Orders, order => order.hidden_car,{nullable:true})
  @JoinColumn({name:"order_id"})
  order?: Orders[] ;

  @Column({ nullable:true})
  watchlist?: boolean ;

  @Column('text', { array: true, nullable: true })
  imgUrls?: string[];
}