import { BaseEntity, Column, CreateDateColumn, Entity, Index, JoinColumn, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Orders } from './Order';

@Entity()
@Index("indx_model_makes_year_vin", ["model", "makes", "car_age", "vin"])
@Index("indx_model", ["model"])
@Index("indx_makes", ["makes"])
@Index("indx_year", ["car_age"])
@Index("indx_lot", ["lot"])
@Index("indx_vin", ["vin"])
@Index('idx_by_admin', ['by_admin'])
@Index('idx_by_price', ['final_bid_formatted'])
@Index('idx_by_name', ['name'], { where: "hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(hidden_car_from_web, 'auchistory')" })
@Index('idx_cars_make_model_year_hidden_id', [
  'makes',
  'model',
  'car_age',
], { where: "hidden_car_from_web IS NULL OR NOT JSONB_EXISTS(hidden_car_from_web, 'auchistory')" })

export class Cars extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  has_video: boolean;

  @Column({ nullable: true })
  has_360_view: boolean;

  @Column({ nullable: true })
  video_url: string;

  @Column({ nullable: true })
  view_360_url: string;

  @Column({ nullable: true })
  see_price_trans: string;

  @Column({ nullable: true })
  language: string;

  @Column({ nullable: true })
  damage_trans: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  tag: string;

  @Column({ nullable: true })
  lot: string;

  @Column({ nullable: true, unique: true })
  vin: string;

  @Column({ nullable: true })
  body_style: string;

  @Column({ nullable: true })
  drive_type: string;

  @Column({ nullable: true })
  odometer: number;

  @Column({ nullable: true })
  odometer_to_string: string;

  @Column({ nullable: true })
  odometer_substr: number;

  @Column({ nullable: true })
  odometer_km_substr: number;


  @Column({ nullable: true })
  milage_trans: string;

  @Column({ nullable: true })
  miles_trans: string;


  @Column({ nullable: true })
  name_long: string;

  @Column({ nullable: true })
  number_trans: string;

  @Column({ nullable: true })
  location: string;

  @Column({ nullable: true })
  location_trans: string;

  @Column({ nullable: true })
  document_trans: string;

  @Column({ nullable: true })
  sale_document: string;

  @Column({ nullable: true })
  sale_document_state: string;

  @Column({ nullable: true })
  sale_document_split: string;

  @Column({ nullable: true })
  sale_document_external: string;

  @Column({ nullable: true })
  sale_document_external_status: number;

  @Column({ nullable: true })
  search_status: string;

  @Column({ nullable: true })
  seller: string;

  @Column({ nullable: true })
  seller_trusted: number;

  @Column({ nullable: true })
  seller_long: string;

  @Column({ nullable: true })
  seller_trans: string;

  @Column({ nullable: true })
  sold_before: number;

  @Column({ nullable: true })
  sold_by_buy_now_trans: string;

  @Column("json", { nullable: true })
  specs: {
    drive_type: number;
    engine_rendered: string;
    fuel_type:string;
    hybrid:string;
    key_info:string;
    transmission:number;
  } | null;

  @Column({ nullable: true })
  loss_type: string;

  @Column({ nullable: true })
  primary_damage: string;

  @Column({ nullable: true })
  secondary_damage: string;

  @Column({ nullable: true })
  key_type: string;

  @Column({ nullable: true })
  model: string;

  @CreateDateColumn({ nullable: true })
  createdAt: string;

  @Column({ nullable: true })
  car_age: string;

  @Column({ nullable: true })
  makes: string;

  @Column({ nullable: true })
  start_code: string;

  @Column({ nullable: true })
  start_code_color: string;

  @Column({ nullable: true })
  left_trans: string;

  @Column({ nullable: true })
  prebid_close_time: string;

  @Column({ nullable: true })
  prebid_closed_info_trans: string;

  @Column({ nullable: true })
  prebid_closed_trans: string;

  @Column({ nullable: true })
  prebid_price: string;

  @Column({ nullable: true })
  time_left: number;

  @Column({ nullable: true })
  time_left_formatted: number;

  @Column({ nullable: true })
  final_bid: string;

  @Column({ nullable: true })
  final_bid_trans: string;

  @Column({ nullable: true })
  final_bid_formatted: string;

  @Column({ nullable: true })
  need_login: number;

  @Column({ nullable: true })
  buy_now_price: string;

  @Column({ nullable: true })
  buy_now_trans: string;

  @Column({ nullable: true, default: false })
  by_admin: boolean;

  @Column({ nullable: true })
  status: number;

  @Column({ nullable: true })
  status_trans: string;


  @Column({ nullable: true })
  engine: string;

  @Column({ nullable: true })
  fuel_type: string;


  @Column({ default: false })
  car_hidden: boolean;


  @Column({ type: 'jsonb', nullable: true, default: null })
  hidden_car_from_web: {
    damagedcarvin: boolean;
    auchistory: boolean;
    checkedvin: boolean;
  };

  @Column({ nullable: true })
  unhide_from: string;

  @Column({ nullable: true })
  cylinder: string;

  @Column({ nullable: true })
  text_generation: string;

  @Column({ nullable: true })
  text_generation_dcv: string;

  @Column({ nullable: true })
  text_generation_check: string;

  @Column({ nullable: true })
  transmission: string;

  @Column({ nullable: true })
  folder_name: string;

  @OneToMany(() => Orders, order => order.hidden_car, { nullable: true })
  @JoinColumn({ name: "order_id" })
  order: Orders[];

  @Column({ nullable: true })
  watchlist: boolean;

  @Column({nullable:true})
  exterior_type:string;

  @Column({nullable:true})
  interior_type:string;

  @Column({nullable:true})
  restraint_type:string;

  @Column({nullable:true})
  airbag_type:string;

  @Column('text', { array: true, nullable: true })
  imgUrls: string[];
}