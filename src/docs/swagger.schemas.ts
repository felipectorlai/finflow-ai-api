export const schemas = {
    LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
            email: {
                type: "string",
                format: "email",
                example: "user@example.com",
            },
            password: {
                type: "string",
                format: "password",
                example: "password123",
            },
        },
    },

    LoginResponse: {
        type: "object",
        properties: {
            accessToken: {
                type: "string",
            },
            refreshToken: {
                type: "string",
            },
            user: {
                $ref: "#/components/schemas/User",
            },
        },
    },

    RefreshTokenRequest: {
        type: "object",
        required: ["refreshToken"],
        properties: {
            refreshToken: {
                type: "string",
                example: "refresh_token_here",
            },
        },
    },

    RefreshTokenResponse: {
        type: "object",
        properties: {
            accessToken: {
                type: "string",
            },
            refreshToken: {
                type: "string",
            },
        },
    },

    LogoutRequest: {
        type: "object",
        required: ["refreshToken"],
        properties: {
            refreshToken: {
                type: "string",
                example: "refresh_token_here",
            },
        },
    },

    LogoutResponse: {
        type: "object",
        properties: {
            message: {
                type: "string",
                example: "Logged out successfully",
            },
        },
    },

    CreateUserRequest: {
        type: "object",
        required: ["name", "email", "password"],
        properties: {
            name: {
                type: "string",
                example: "John Doe",
            },
            email: {
                type: "string",
                format: "email",
                example: "user@example.com",
            },
            password: {
                type: "string",
                format: "password",
                example: "password123",
            },
        },
    },

    User: {
        type: "object",
        properties: {
            id: {
                type: "string",
                example: "uuid",
            },
            name: {
                type: "string",
                example: "John Doe",
            },
            email: {
                type: "string",
                example: "user@example.com",
            },
            createdAt: {
                type: "string",
                format: "date-time",
            },
        },
    },

    Category: {
        type: "object",
        properties: {
            id: {
                type: "string",
            },
            name: {
                type: "string",
                example: "Market",
            },
            type: {
                type: "string",
                enum: ["INCOME", "EXPENSE"],
                example: "EXPENSE",
            },
            userId: {
                type: "string",
            },
            createdAt: {
                type: "string",
                format: "date-time",
            },
        },
    },

    CreateCategoryRequest: {
        type: "object",
        required: ["name"],
        properties: {
            name: {
                type: "string",
                example: "Market",
            },
            type: {
                type: "string",
                enum: ["INCOME", "EXPENSE"],
                example: "EXPENSE",
            },
        },
    },

    UpdateCategoryRequest: {
        type: "object",
        description: "Send any of the fields. Changing type also changes the type of the category's transactions.",
        properties: {
            name: {
                type: "string",
                example: "Supermarket",
            },
            type: {
                type: "string",
                enum: ["INCOME", "EXPENSE"],
                example: "EXPENSE",
            },
        },
    },

    Transaction: {
        type: "object",
        properties: {
            id: {
                type: "string",
            },
            amount: {
                type: "number",
                example: 120,
            },
            description: {
                type: "string",
                example: "Monthly groceries",
            },
            type: {
                type: "string",
                enum: ["INCOME", "EXPENSE"],
                example: "EXPENSE",
            },
            userId: {
                type: "string",
            },
            categoryId: {
                type: "string",
            },
            date: {
                type: "string",
                format: "date-time",
                description: "When the transaction happened (set by the user)",
            },
            createdAt: {
                type: "string",
                format: "date-time",
            },
        },
    },

    CreateTransactionRequest: {
        type: "object",
        required: ["amount", "categoryId"],
        properties: {
            amount: {
                type: "number",
                example: 120,
            },
            description: {
                type: "string",
                example: "Monthly groceries",
            },
            type: {
                type: "string",
                enum: ["INCOME", "EXPENSE"],
                example: "EXPENSE",
            },
            categoryId: {
                type: "string",
                example: "category_uuid",
            },
            date: {
                type: "string",
                example: "2026-12-10",
                description: "YYYY-MM-DD or ISO 8601 date-time. Defaults to now on create",
            },
        },
    },

    UpdateTransactionRequest: {
        type: "object",
        properties: {
            amount: {
                type: "number",
                example: 150,
            },
            description: {
                type: "string",
                example: "Updated transaction description",
            },
            type: {
                type: "string",
                enum: ["INCOME", "EXPENSE"],
                example: "EXPENSE",
            },
            categoryId: {
                type: "string",
                example: "category_uuid",
            },
            date: {
                type: "string",
                example: "2026-12-10",
                description: "YYYY-MM-DD or ISO 8601 date-time. Defaults to now on create",
            },
        },
    },

    UpdateBudgetRequest: {
        type: "object",
        description: "Send any of the fields.",
        properties: {
            amount: {
                type: "number",
                example: 1200,
            },
            categoryId: {
                type: "string",
                example: "category_uuid",
            },
        },
    },

    Budget: {
        type: "object",
        properties: {
            id: {
                type: "string",
            },
            amount: {
                type: "number",
                example: 1000,
            },
            userId: {
                type: "string",
            },
            categoryId: {
                type: "string",
            },
            createdAt: {
                type: "string",
                format: "date-time",
            },
        },
    },

    CreateBudgetRequest: {
        type: "object",
        required: ["amount", "categoryId"],
        properties: {
            amount: {
                type: "number",
                example: 1000,
            },
            categoryId: {
                type: "string",
                example: "category_uuid",
            },
        },
    },

    ParserRequest: {
        type: "object",
        required: ["message"],
        properties: {
            message: {
                type: "string",
                example: "market 120 groceries",
            },
        },
    },

    DashboardSummary: {
        type: "object",
        properties: {
            period: {
                type: "string",
                example: "month",
            },
            startDate: {
                type: "string",
                format: "date-time",
            },
            endDate: {
                type: "string",
                format: "date-time",
            },
            totalIncome: {
                type: "number",
                example: 5000,
            },
            totalExpense: {
                type: "number",
                example: 2000,
            },
            balance: {
                type: "number",
                example: 3000,
            },
            totalTransactions: {
                type: "number",
                example: 4,
            },
            expenseTrend: {
                type: "object",
                properties: {
                    current: {
                        type: "number",
                        example: 2000,
                    },
                    previous: {
                        type: "number",
                        example: 1500,
                    },
                    difference: {
                        type: "number",
                        example: 500,
                    },
                    percentage: {
                        type: "number",
                        example: 33.33,
                    },
                },
            },
            categories: {
                type: "array",
                items: {
                    type: "object",
                    properties: {
                        categoryId: {
                            type: "string",
                        },
                        name: {
                            type: "string",
                            example: "Market",
                        },
                        total: {
                            type: "number",
                            example: 1200,
                        },
                        budget: {
                            type: "number",
                            nullable: true,
                            example: 1500,
                        },
                        remaining: {
                            type: "number",
                            nullable: true,
                            example: 300,
                        },
                        percentageUsed: {
                            type: "number",
                            nullable: true,
                            example: 80,
                        },
                        status: {
                            type: "string",
                            enum: ["no_budget", "healthy", "warning", "exceeded"],
                            example: "warning",
                        },
                        message: {
                            type: "string",
                            example: "You have used 80% of your budget.",
                        },
                    },
                },
            },
        },
    },

    ErrorResponse: {
        type: "object",
        properties: {
            message: {
                type: "string",
                example: "Validation error",
            },
        },
    },
};