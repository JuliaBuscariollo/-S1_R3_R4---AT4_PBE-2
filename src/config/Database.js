import msql from 'mysql2/promise';
import 'dotenv/config'

//design pattern: singleton-> permite a criacão de aoenas uma instancia de clase
class DataBase{
    static #instance=null;
    #pool = null;

    #createPool(){
        this.#pool = msql.createPool({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_DATABASE,
            port: process.env.DB_PORT,

            waitForConnections:true,
            connectionLimit:100,
            queueLimit:0
        
        })
    }

    static getInstance(){
        if(!DataBase.#instance){
            DataBase.#instance = new DataBase();
            DataBase.#instance.#createPool();
        }
        return DataBase.#instance;
    }

    getPool(){
        return this.#pool;
    }
}

export const connection = DataBase.getInstance().getPool();