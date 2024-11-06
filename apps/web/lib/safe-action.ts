import { createSafeActionClient, DEFAULT_SERVER_ERROR_MESSAGE } from "next-safe-action";
import { valibotAdapter } from "next-safe-action/adapters/valibot";
import { v4 } from "uuid";
import * as v from "valibot";
import { logger } from "./logger";
import { getSession } from "./session";

export class ActionError extends Error {
  readonly data: Record<string, unknown> | undefined;

  constructor(message: string, data?: Record<string, unknown>) {
    super(message);
    this.data = data;
  }
}

export class HttpError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message), (this.status = status);
  }
}

export const actionClient = createSafeActionClient({
  validationAdapter: valibotAdapter(),
  handleReturnedServerError(e) {
    if (e instanceof ActionError) {
      return { message: e.message, data: e.data || undefined };
    }

    logger.error(e);
    return { message: DEFAULT_SERVER_ERROR_MESSAGE };
  },
  defineMetadataSchema() {
    return v.object({
      actionName: v.string("Must provide an action name."),
      message: v.string("Must provide a message for the action."),
    });
  },
  handleServerErrorLog() {},
})
  .use(async ({ next }) => {
    const reqId = v4();

    return next({ ctx: { reqId } });
  })
  .use(async ({ next, clientInput, metadata, ctx }) => {
    logger.info({ reqId: ctx.reqId, context: metadata.actionName, data: clientInput }, metadata.message);

    const result = await next();

    if (!result.success && result.validationErrors) {
      logger.warn(
        { reqId: ctx.reqId, context: metadata.actionName, data: result.validationErrors },
        `${metadata.message} validation errors`,
      );

      throw new ActionError(`Failed to execute action: ${metadata.actionName}. See logs for more details.`, {
        _errors: result.validationErrors._errors,
      });
    }

    if (!result.success && result.serverError) {
      logger.error(
        { reqId: ctx.reqId, context: metadata.actionName, data: result.serverError },
        `${metadata.message} error`,
      );

      const errorMessage =
        result.serverError?.message || `Failed to execute action: ${metadata.actionName}. See logs for more details.`;

      const error = new ActionError(errorMessage);
      error.name = metadata.actionName;
      throw error;
    }

    logger.info({ reqId: ctx.reqId, context: metadata.actionName, data: result.data }, `${metadata.message} response`);

    return result;
  });

export const authActionClient = actionClient.use(async ({ next, ctx }) => {
  const session = await getSession();

  return next({ ctx: { ...ctx, token: session.accessToken, user: session.user } });
});
