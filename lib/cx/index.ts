import type { Cx } from "./types";
import koa from "./knee-osteoarthritis"; import hoa from "./hip-arthritis"; import avn from "./avascular-necrosis-hip";
import acl from "./acl-tear"; import men from "./meniscus-tear"; import pjr from "./painful-joint-replacement";
export const cxPages: Cx[] = [koa, hoa, avn, acl, men, pjr];
export const cxBySlug = (s: string) => cxPages.find((c) => c.slug === s);
