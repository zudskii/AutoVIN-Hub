// import { getDBConnection } from "@/db";
// import { Cars } from "@/db/entity/Product";

// async function deleteCarsWithFewImages() {
//     try {
//         // Step 1: Retrieve cars from the repository
//         const connection = await getDBConnection();
//         const cars = await connection.getRepository(Cars).find();

//         // Step 2: Filter out the cars with fewer than 5 images
//         const carsWithMoreThanFiveImages = cars.filter(car => (car.imgUrls?.length as any) <= 5);

//         // Step 3: Delete each car from the database
//         await Promise.all(carsWithMoreThanFiveImages.map(async car => {
//             await connection.createQueryBuilder()
//                 .delete()
//                 .from(Cars)
//                 .where("id = :id", { id: car.id }) // Use car.id instead of id
//                 .execute();
//             console.log(`Car with ID ${car.id} deleted.`);
//         }));

//         console.log('Deletion process completed.');
//     } catch (error) {
//         console.error('Error deleting cars:', error);
//     }
// }

// export default deleteCarsWithFewImages;