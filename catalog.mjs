import { milestoneRows } from "./app/milestones.mjs";
export const seed = `INSERT INTO mc_milestones(element,category)
  SELECT element,category FROM jsonb_to_recordset($1::jsonb) AS m(element text,category text)
  ON CONFLICT(element) DO UPDATE SET category=excluded.category`;
export const values = [JSON.stringify(milestoneRows)];
