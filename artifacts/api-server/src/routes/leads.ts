import { Router, type IRouter } from "express";
import { db, contactMessagesTable, demoRequestsTable } from "@workspace/db";
import {
  CreateContactMessageBody,
  CreateContactMessageResponse,
  CreateDemoRequestBody,
  CreateDemoRequestResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact-messages", async (req, res): Promise<void> => {
  const parsed = CreateContactMessageBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid contact message body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [contactMessage] = await db
    .insert(contactMessagesTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(CreateContactMessageResponse.parse(contactMessage));
});

router.post("/demo-requests", async (req, res): Promise<void> => {
  const parsed = CreateDemoRequestBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid demo request body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [demoRequest] = await db
    .insert(demoRequestsTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(CreateDemoRequestResponse.parse(demoRequest));
});

export default router;
