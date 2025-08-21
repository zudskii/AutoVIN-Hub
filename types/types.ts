import { link } from "fs";
import React from "react";

export type BlogType = {
    id?: number | string;
    title?: string;
    content?: string;
    image?: string;
    author?:string;
    date?:string;

}
export type CrumbType = {
    label: string | undefined;
    path: string;
}

export type MakeType = {
    id: string;
    make: string;
    model: string;
    type: string;
    type_translated: string;
}

export type MenuChildrenType = {
    link: string;
    label: string;

}
export type MenuType = {
    link?: string;
    label?: string;
    dropdown?: boolean;
    icon?: React.JSX.Element | any,
    children?: MenuChildrenType[],
}

export type CarType = {
    id: number;
    has_video: boolean;
    has_360_view: boolean;
    video_url: string;
    view_360_url: string;
    name: string;
    tag: string;
    lot: string;
    vin: string;
    body_style: string;
    drive_type: string;
    odometer: number;
    odometer_to_string: string;
    odometer_substr: number;
    odometer_km_substr: number;
    loss_type: string;
    primary_damage: string;
    secondary_damage: string;
    key_type: string;
    model: string;
    createdAt: string;
    car_age: string;
    makes: string;
    start_code: string;
    start_code_color: string;
    prebid_close_time: string;
    final_bid_formatted: string;
    status_trans: string;
    engine: string;
    fuel_type: string;
    cylinder: string;
    transmission: string;
    folder_name: string;
    exterior_type: string;
    imgUrls: string[];
    [key: string]: any;
}