import {Request, Response, NextFunction} from "express"
import { SortOption } from "../types/sort.types";

declare module 'express' {
    interface Request {
        sortOptions?: SortOption[]
    }
}

export const sortParser = (req:Request, res:Response, next:NextFunction) => {
    const sortQuery = req.query.sort as string;
    if(!sortQuery){
        req.sortOptions = []
        return next()
    }

    const sortOptions: SortOption[] = [];
    const sortFields = sortQuery.split(',');

    for(const field of sortFields){
        let direction: 'asc' | 'desc' = 'asc'
        let sortField = field

        if(field.startsWith('-')){
            direction = 'desc'
            sortField = field.substring(1)
        }

        sortOptions.push({
            field: sortField,
            direction
        })
    }

    req.sortOptions = sortOptions
    next()
}