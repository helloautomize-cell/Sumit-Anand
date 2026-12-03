import type { Tx } from "./types";
import pkr from "./partial-knee-replacement"; import nav from "./navigation-knee-replacement"; import rkr from "./revision-knee-replacement";
import thr from "./total-hip-replacement"; import phr from "./partial-hip-replacement"; import rhr from "./revision-hip-replacement";
import acl from "./acl-reconstruction"; import men from "./meniscus-repair"; import art from "./arthroscopy"; import spm from "./sports-medicine";
export const txPages: Tx[] = [pkr, nav, rkr, thr, phr, rhr, acl, men, art, spm];
export const txBySlug = (s: string) => txPages.find((t) => t.slug === s);
