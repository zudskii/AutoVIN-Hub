import cors from 'cors';
import express from 'express';
import enforce from 'express-sslify';
import helmet from 'helmet';
import { createServer } from 'http';
import path from 'path';
import requestIp from "request-ip";
import { AppDataSource } from './data-source';
import adminRouter from './routers/admin-router';
import auth from './routers/auth-router';
import awsuploaderRouter from './routers/aws-uploader';
import orderFetching from './routers/hidden-orders';
import mailAuth from './routers/mail-auth';
import modelRouter from './routers/models-router';
import paypalPaymentRouter from "./routers/paypal-paymethod";
import productRouter from './routers/product-router';
import public_router from './routers/public-router';

const app = express();
const http = createServer(app);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(helmet());
app.use(helmet.contentSecurityPolicy());
app.use(helmet.hsts());
app.use(helmet.noSniff());
app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(requestIp.mw());

AppDataSource.initialize()
  .then(() => {
    console.log("Main Data Source has been initialized!");
  })
  .catch((err) => {
    console.error("Error during Data Source initialization:", err);
  });

if (process.env.NODE_ENV === 'production') {
  app.use(enforce.HTTPS({ trustProtoHeader: true }));
}

app.use((req, _, next) => {
  const clientIp = req.clientIp;
  console.log(`Client IP: ${clientIp}`);
  next();
});

app.use("/assets/admin/user", express.static(path.join(__dirname, "../public/admin/user")));
app.use("/assets/admin", express.static(path.join(__dirname, "../public/admin")));
app.use("/assets/images", express.static(path.join(__dirname, "../public/images")));


app.use("/api/orders", orderFetching);
app.use("/api/verify", mailAuth);
app.use("/api/admin/users", adminRouter);
app.use("/api/admin/product", productRouter);
app.use("/api/upload", awsuploaderRouter);
app.use("/api/public", public_router);
app.use("/api/auth", auth);
app.use("/api/checkout", paypalPaymentRouter);
app.use("/en", modelRouter);

http.listen(process.env.PORT || 8881, () => {
  console.info('server connected 8881');
});
