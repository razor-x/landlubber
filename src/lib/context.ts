import { createLogger, type LoggerContext } from './logger.ts'

export type DefaultContext = LoggerContext

export const defaultMiddleware = [createLogger]
