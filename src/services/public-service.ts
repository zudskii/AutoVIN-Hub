import { Cars } from "../entity/Product";

class PublicService {
    async getRandomCar(limit: number, filter: string) {
        return await Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.folder_name', 'cars.lot', 'cars.primary_damage', 'cars.imgUrls', 'cars.odometer_to_string',
                'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.name',
                'cars.tag', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes', 'cars.model', 'cars.car_age',])
            .orderBy("cars.id", "DESC")
            .andWhere(filter)
            .take(limit)
            .getMany();

    }

    async getRecentCar(limit: number, filter: string) {
        return await Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.folder_name', 'cars.lot', 'cars.primary_damage', 'cars.imgUrls', 'cars.odometer_to_string',
                'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.name',
                'cars.tag', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes', 'cars.model', 'cars.car_age',])
            .orderBy("cars.id", "DESC")
            .where("CASE WHEN cars.final_bid_formatted ~ '^[\$,0-9]+$' THEN CAST(REPLACE(REPLACE(cars.final_bid_formatted, '$', ''), ',', '') AS NUMERIC) ELSE NULL END > 100000")
            .andWhere(filter)
            .take(limit)
            .getMany();

    }
    async getPopularCar(limit: number, filter: string) {
        return await Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.folder_name', 'cars.lot', 'cars.primary_damage', 'cars.imgUrls', 'cars.odometer_to_string',
                'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.name',
                'cars.tag', 'cars.drive_type', 'cars.by_admin', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes', 'cars.model', 'cars.car_age',])
            .orderBy("cars.id", "DESC")
            .where('cars.by_admin = :admin', { admin: true })
            .andWhere(filter)
            .take(limit)
            .getMany();

    }
    async getNewestCar(limit: number, filter: string) {
        return await Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.folder_name', 'cars.lot', 'cars.primary_damage', 'cars.imgUrls', 'cars.odometer_to_string',
                'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.name',
                'cars.tag', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes', 'cars.model', 'cars.car_age',])
            .orderBy("cars.id", "DESC")
            .where("cars.car_age = :age", { age: '2025' })
            .orWhere("cars.car_age = :age", { age: '2024' })
            .andWhere(filter)
            .take(limit)
            .getMany();

    }
    async getOldCar(limit: number, filter: string) {
        return await Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.folder_name', 'cars.lot', 'cars.primary_damage', 'cars.imgUrls', 'cars.odometer_to_string',
                'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.name',
                'cars.tag', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes', 'cars.model', 'cars.car_age',])
            .orderBy("cars.id", "DESC")
            .where("cars.car_age < :age", { age: '2015' })
            .andWhere(filter)
            .take(limit)
            .getMany();

    }
    async getvinDecoder(limit: number, name: string, filter: string) {
        const TIMEOUT = 3500; // 3,5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<[]>(resolve => setTimeout(() => resolve([]), TIMEOUT));

        const query = Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.lot', 'cars.name', 'cars.folder_name', 'cars.tag', 'cars.imgUrls', 'cars.primary_damage', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes', 'cars.model', 'cars.car_age',])
            .where("LOWER(cars.name) LIKE LOWER(:name)", { name: `%${name}%` })
            .andWhere(filter)
            .orderBy("cars.id", "DESC")
            .take(limit)
            .getMany();

        return Promise.race([
            query,
            timeout
        ]).catch(err => {

            console.error('Error occurred during query:', err);
            return [];
        });


    }
    async getRecentvinDecoder(limit: number, name: string, filter: string) {
        const TIMEOUT = 3500; // 3,5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<[]>(resolve => setTimeout(() => resolve([]), TIMEOUT));

        const query = Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.lot', 'cars.name', 'cars.folder_name', 'cars.tag', 'cars.imgUrls', 'cars.primary_damage', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes', 'cars.model', 'cars.car_age'])
            .where("LOWER(cars.name) LIKE LOWER(:name)", { name: `%${name}%` })
            .andWhere(filter)
            .orderBy("cars.id", "DESC")
            .take(limit)
            .getMany();

        return Promise.race([
            query,
            timeout
        ]).catch(err => {
            // Log the error if needed
            console.error('Error occurred during query:', err);
            return [];
        });
    }

    async getModelsByvinDecoder(limit: number, name: String, filter: string) {
        const TIMEOUT = 3500; // 3,5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<[]>(resolve => setTimeout(() => resolve([]), TIMEOUT));

        const query = Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.lot', 'cars.name', 'cars.folder_name', 'cars.tag', 'cars.imgUrls', 'cars.primary_damage', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes', 'cars.model', 'cars.car_age'])
            .where("LOWER(cars.name) LIKE LOWER(:fullName)", { fullName: `%${name}%` })
            .andWhere(filter)
            .orderBy("cars.id", "DESC")
            .take(limit)
            .getMany();

        return Promise.race([
            query,
            timeout
        ]).catch(err => {
            // Log the error if needed
            console.error('Error occurred during query:', err);
            return [];
        });
    }
    async getHomeModelsByvinDecoder(limit: number, name: String, filter: string) {
        const TIMEOUT = 3500; // 3,5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<[]>(resolve => setTimeout(() => resolve([]), TIMEOUT));

        const query = Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.lot', 'cars.name', 'cars.folder_name', 'cars.tag', 'cars.imgUrls', 'cars.primary_damage', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes', 'cars.model', 'cars.car_age'])
            .where("LOWER(cars.name) LIKE LOWER(:fullName)", { fullName: `%${name}%` })
            .andWhere(filter)
            .orderBy("cars.id", "DESC")
            .take(limit)
            .getMany();

        return Promise.race([
            query,
            timeout
        ]).catch(err => {
            // Log the error if needed
            console.error('Error occurred during query:', err);
            return [];
        });
    }


    async getCarByVinOrLot(vin: string, filter: string) {
        return await Cars
            .createQueryBuilder('cars')
            .where(vin.startsWith('0-') || vin.startsWith('1-') ? 'lot = :lot' : 'vin = :vin', {
                lot: vin.startsWith('0-') || vin.startsWith('1-') ? vin : null,
                vin: vin.startsWith('0-') || vin.startsWith('1-') ? null : vin.toUpperCase()
            })
            .andWhere(filter)
            .getOne();
    }
    async getCarByMakes(skip: number, take: number, make: string, filter: string) {
        const TIMEOUT = 5000; // 5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<[]>(resolve => setTimeout(() => resolve([]), TIMEOUT));
        const query = Cars
            .createQueryBuilder('cars')
            .select(['cars.id', 'cars.vin', 'cars.text_generation', 'cars.lot',
                'cars.primary_damage', 'cars.imgUrls', 'cars.odometer_to_string', 'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type',
                'cars.prebid_close_time', 'cars.name', 'cars.tag', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes',
                'cars.model', 'cars.car_age', 'cars.folder_name'])
            .where("LOWER(cars.makes) = LOWER(:make)", { make: make })
            .andWhere(filter)
            .orderBy("cars.id", "DESC")
            .skip(skip)
            .take(take)
            .getMany();
        return Promise.race([
            query,
            timeout
        ]).catch(err => {
            // Log the error if needed
            console.error('Error occurred during query:', err);
            return [];
        });
    }
    async getCarByVinAndMakes(vin: string, make: string, filter: string) {
        return await Cars
            .createQueryBuilder('cars')
            .select(['cars.id', 'cars.vin', 'cars.text_generation', 'cars.lot',
                'cars.primary_damage', 'cars.imgUrls', 'cars.odometer_to_string', 'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type',
                'cars.prebid_close_time', 'cars.name', 'cars.tag', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.makes',
                'cars.model', 'cars.car_age', 'cars.folder_name'])
            .where('cars.vin = :vin', { vin: vin })
            .andWhere('LOWER(cars.makes) = LOWER(:make)', { make: make })
            .andWhere(filter)
            .getOne();
    }

    async getProductByLot(lot: string, filter: string) {
        return await Cars
            .createQueryBuilder('cars')
            .select(['cars.id', 'cars.vin', 'cars.text_generation', 'cars.lot', 'cars.primary_damage','cars.makes', 'cars.model', 'cars.folder_name', 'cars.imgUrls', 'cars.odometer_to_string', 'cars.odometer', 'cars.final_bid_formatted', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.name', 'cars.tag', 'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type'])
            .where("cars.lot = :lot", { lot: lot })
            .andWhere(filter)
            .getOne();
    }

    async getPublicCars(skip: number, take: number, filter: string) {
        const TIMEOUT = 5000; // 5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<[]>(resolve => setTimeout(() => resolve([]), TIMEOUT));
        const query = Cars
            .createQueryBuilder('cars')
            .select(["cars.odometer_to_string", "cars.primary_damage", "cars.folder_name",
                "cars.final_bid_formatted", "cars.id", "cars.name", "cars.imgUrls", "cars.tag",
                "cars.start_code", "cars.odometer", "cars.vin", "cars.transmission", "cars.lot", 'cars.makes', 'cars.model', 'cars.car_age',])
            .where(filter)
            .orderBy("cars.id", "DESC")
            .skip(skip)
            .take(take)
            .getMany();
        return Promise.race([
            query,
            timeout
        ]).catch(err => {
            // Log the error if needed
            console.error('Error occurred during query:', err);
            return [];
        });
    }

    async getCarsByName(skip: number, take: number, make: string, filter: string) {
        const TIMEOUT = 5000; // 5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<[]>(resolve => setTimeout(() => resolve([]), TIMEOUT));

        const query = Cars
            .createQueryBuilder("cars")
            .select(['cars.id', 'cars.vin', 'cars.lot', 'cars.name', 'cars.folder_name', 'cars.tag',
                'cars.imgUrls', 'cars.primary_damage', 'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time', 'cars.drive_type',
                'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type', 'cars.odometer_to_string', 'cars.odometer', 'cars.final_bid_formatted'
                , 'cars.makes', 'cars.model', 'cars.car_age',])
            .where("LOWER(cars.makes) = LOWER(:make)", { make: `${make}` })
            .andWhere(filter)
            .orderBy("cars.id", "DESC")
            .skip(skip)
            .take(take)
            .getMany();

        return Promise.race([
            query,
            timeout
        ]).catch(err => {
            // Log the error if needed
            console.error('Error occurred during query:', err);
            return [];
        });

    }

    async getCarsByNameAndModel(skip: number, take: number, make: string, model: string, filter: string) {
        const TIMEOUT = 5000; // 5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<[]>(resolve => setTimeout(() => resolve([]), TIMEOUT));

        const query = Cars
            .createQueryBuilder("cars")
            .select([
                'cars.id', 'cars.vin', 'cars.lot', 'cars.name', 'cars.tag',
                'cars.folder_name', 'cars.imgUrls', 'cars.primary_damage',
                'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time',
                'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type',
                'cars.odometer_to_string', 'cars.odometer', 'cars.final_bid_formatted',
                'cars.makes', 'cars.model', 'cars.car_age',
            ])
            .where("LOWER(cars.makes) = LOWER(:make)", { make: `${make}` })
            .andWhere("LOWER(cars.model) = LOWER(:model)", { model: `${model}` })
            .andWhere(filter)
            .orderBy("cars.id", "DESC")
            .skip(skip)
            .take(take)
            .getMany();

        return Promise.race([
            query,
            timeout
        ]).catch(err => {
            // Log the error if needed
            console.error('Error occurred during query:', err);
            return [];
        });

    }

    async getCarsByNameAndModelAndYear(skip: number, take: number, make: string, model: string, year: string, filter: string) {
        const TIMEOUT = 5000; // 5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<[]>(resolve => setTimeout(() => resolve([]), TIMEOUT));

        // The actual query wrapped in a promise
        const query = Cars
            .createQueryBuilder("cars")
            .select([
                'cars.id', 'cars.vin', 'cars.lot', 'cars.name', 'cars.tag',
                'cars.folder_name', 'cars.imgUrls', 'cars.primary_damage',
                'cars.secondary_damage', 'cars.key_type', 'cars.prebid_close_time',
                'cars.drive_type', 'cars.start_code', 'cars.cylinder', 'cars.engine', 'cars.fuel_type',
                'cars.odometer_to_string', 'cars.odometer', 'cars.final_bid_formatted',
                'cars.makes', 'cars.model', 'cars.car_age',
            ])
            .where("LOWER(cars.makes) = LOWER(:make)", { make: `${make}` })
            .andWhere("LOWER(cars.model) = LOWER(:model)", { model: `${model}` })
            .andWhere("cars.car_age = :year", { year: `${year}` })
            .andWhere(filter)
            .orderBy("cars.id", "DESC")
            .skip(skip)
            .take(take)
            .getMany();

        // Race the query against the timeout
        return Promise.race([
            query,
            timeout
        ]).catch(err => {
            // Log the error if needed
            console.error('Error occurred during query:', err);
            return [];
        });
    }

    async getCarsByNameAndModelAndYearAndVin(_: string, __: string, ___: string, vin: string, filter: string) {
        const TIMEOUT = 3500; // 3.5 seconds

        // Function to create a timeout promise
        const timeout = new Promise<{}>(resolve => setTimeout(() => resolve({}), TIMEOUT));
        const query = Cars
            .createQueryBuilder("cars")
            .where("cars.vin = :vin", { vin: vin })
            // .orWhere("LOWER(cars.makes) = LOWER(:make)", { make: `${make}` })
            // .orWhere("LOWER(cars.model) = LOWER(:model)", { model: `${model}` })
            // .orWhere("cars.car_age = :year", { year: `${year}` })
            .andWhere(filter)
            .getOne();

        return Promise.race([
            query,
            timeout
        ]).catch(err => {
            // Log the error if needed
            console.error('Error occurred during query:', err);
            return {};
        });
    }
}

export default new PublicService();