import express from "express";
import jwt from "jsonwebtoken";
import { db } from "@repo/db/config";
import { JWT_SECRET } from "@repo/backend-common/config";
import { middleware } from "./middleware";
import bcrypt from "bcrypt";
import {
    CreateRoomSchema,
    CreateUserSchema,
    SigninSchema
} from "@repo/common/types";

const app = express();

app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "HTTP backend is running"
    });
});

// Signup
app.post("/signup", async (req, res) => {
    const parsedData = CreateUserSchema.safeParse(req.body);

    if (!parsedData.success) {
        res.status(400).json({
            message: "Validation failed",
            errors: parsedData.error.issues
        });
        return;
    }

    const { email, password, name } = parsedData.data;

    try {
        const existingUser = await db.orm.public.User
            .where({ email })
            .first();

        if (existingUser) {
            res.status(409).json({
                message: "Email already exists"
            });
            return;
        }

        if (Buffer.byteLength(password, "utf8") > 72) {
            res.status(400).json({
                message: "Password exceeds 72 bytes"
            });
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await db.orm.public.User.create({
            email,
            password: hashedPassword,
            name
        });

        res.status(201).json({
            message: "User created successfully",
            userId: user.id
        });

    } catch (error) {
        console.error("Signup error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// Signin
app.post("/signin", async (req, res) => {
    const parsedData = SigninSchema.safeParse(req.body);

    if (!parsedData.success) {
        res.status(400).json({
            message: "Incorrect inputs",
            errors: parsedData.error.issues
        });
        return;
    }

    const { email, password } = parsedData.data;

    try {
        const user = await db.orm.public.User
            .where({ email })
            .first();

        if (!user || Buffer.byteLength(password, "utf8") > 72) {
            res.status(401).json({
                message: "Invalid email or password"
            });
            return;
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            res.status(401).json({
                message: "Invalid email or password"
            });
            return;
        }

        const token = jwt.sign(
            { userId: user.id },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({
            message: "Signin successful",
            token
        });

    } catch (error) {
        console.error("Signin error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// Create room
app.post("/room", middleware, async (req, res) => {
    const parsedData = CreateRoomSchema.safeParse(req.body);

    if (!parsedData.success) {
        res.status(400).json({
            message: "Incorrect inputs",
            errors: parsedData.error.issues
        });
        return;
    }

    // Room database implementation pending
    res.status(501).json({
        message: "Room creation not implemented"
    });
});

// Start server
async function startServer() {
    try {
        await db.connect();

        console.log("Database connected successfully");

        app.listen(3001, () => {
            console.log("HTTP server running on port 3001");
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();