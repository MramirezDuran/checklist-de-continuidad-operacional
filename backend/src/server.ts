import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';

export const createApp = (): Express => {
    const app: Express = express();

    app.use(cors({
        origin: '*',
        methods: ['GET', 'POST', 'PUT'],
        allowedHeaders: ['Content-Type'],
    }));
    app.use(express.json());

    const DB_PATH = path.join(__dirname, '..', 'db.json');

    interface ChecklistData {
        projectInfo: any;
        checklistResults: any[];
    }

    const readDb = (): Promise<ChecklistData | null> => {
        return new Promise((resolve, reject) => {
            fs.readFile(DB_PATH, 'utf-8', (err, data) => {
                if (err) {
                    if (err.code === 'ENOENT') {
                        return resolve(null);
                    }
                    return reject(err);
                }
                try {
                    resolve(JSON.parse(data));
                } catch (parseError) {
                    reject(parseError);
                }
            });
        });
    };

    const writeDb = (data: ChecklistData): Promise<void> => {
        return new Promise((resolve, reject) => {
            fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8', (err) => {
                if (err) {
                    return reject(err);
                }
                resolve();
            });
        });
    };

    app.get('/api/checklist', async (req: Request, res: Response) => {
        try {
            const data = await readDb();
            if (data) {
                res.status(200).json(data);
            } else {
                res.status(200).json(null);
            }
        } catch (error) {
            console.error('Fallo al leer la base de datos:', error);
            res.status(500).json({ message: 'Error al leer de la base de datos' });
        }
    });

    app.post('/api/checklist', async (req: Request, res: Response) => {
        try {
            const { projectInfo, checklistResults } = req.body;

            if (!projectInfo || !checklistResults) {
                return res.status(400).json({ message: 'Falta projectInfo o checklistResults en el cuerpo de la solicitud' });
            }

            await writeDb({ projectInfo, checklistResults });
            res.status(200).json({ message: 'Datos guardados exitosamente' });

        } catch (error) {
            console.error('Fallo al guardar en la base de datos:', error);
            res.status(500).json({ message: 'Error al guardar en la base de datos' });
        }
    });

    app.put('/api/checklist', async (req: Request, res: Response) => {
        try {
            const { projectInfo, checklistResults } = req.body;

            if (!projectInfo || !checklistResults) {
                return res.status(400).json({ message: 'Falta projectInfo o checklistResults en el cuerpo de la solicitud' });
            }

            const currentData = await readDb();
            if (!currentData) {
                return res.status(404).json({ message: 'No se encontraron datos para actualizar. Utilice POST para crear nuevos datos.' });
            }

            await writeDb({ projectInfo, checklistResults });
            res.status(200).json({ message: 'Datos actualizados exitosamente' });

        } catch (error) {
            console.error('Fallo al actualizar la base de datos:', error);
            res.status(500).json({ message: 'Error al actualizar en la base de datos' });
        }
    });

    return app;
};

const app = createApp();
const port = 8081;

if (require.main === module) {
    app.listen(port, () => {
        console.log(`El servidor backend se está ejecutando en http://localhost:${port}`);
    });
}
