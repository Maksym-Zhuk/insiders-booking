import { FormatRegistry } from "@sinclair/typebox";
import {
    DefaultErrorFunction,
    SetErrorFunction,
} from "@sinclair/typebox/errors";

if (!FormatRegistry.Has("email")) {
    FormatRegistry.Set("email", (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    );
}

SetErrorFunction((error) => error.schema.error ?? DefaultErrorFunction(error));
