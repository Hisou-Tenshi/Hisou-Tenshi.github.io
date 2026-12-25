# 文本内容条款：保留所有权利 + No Capture（ARR-MITNC-NC-1.1）

> 生效日期：2026-12-25。英文控制文本与网站《服务条款》的 [Original Content Licence](https://hisoutenshi.uk/terms-and-conditions/#content-license) 完全一致；若中文说明与英文条款存在差异，以英文条款及适用法律为准。

© 2022–2026 緋想天子（GitHub: Hisou-Tenshi），仅限站点维护者享有权利的原创部分。其他贡献者及权利人保留各自权利。除本文件明确授予的有限权限、不可放弃或依法适用的法定例外以及另行书面授权外，**所有权利保留（All Rights Reserved）**。

## 1. 泛化适用范围：所有子域名与所有根域名文件夹（现有及未来）

本条款与《服务条款》《隐私政策》采用同一泛化范围：凡主机名为 `hisoutenshi.uk` 或以 `.hisoutenshi.uk` 结尾的现有及未来所有子域名（含多级子域名），以及这些主机名下的所有路径、顶层文件夹、嵌套子目录和文件，再加上镜像站 `hisou-tenshi.github.io`，均自动纳入，**无需在清单中逐一列名**。由哪个代码仓库生成、是否由 CI 跨仓库发布到 Pages 子目录、是否代理到 Vercel 或 Cloudflare Workers，都不影响纳入。

以下仅为**非穷尽示例**，遗漏任何新名称不代表排除：

- 当前子域名（括号内为主要源码仓库，来自同名 GitHub 组织 `Hisou-Tenshi`）：`rp-core.hisoutenshi.uk`（`RP-Core`）、`calling.hisoutenshi.uk`（`Calling`）、`acggrid.hisoutenshi.uk`（`ACGMN-Grid`）；未来新增的任意 `<名称>.hisoutenshi.uk` 同样适用。
- 根域名现有及未来文件夹：包括本仓库自建的 `/blogs/`、来自 `cognitive-evolution-engine` 仓库并发布到 Pages 仓库 `horizons/` 目录的 `/horizons/`，以及 `/about-us/`、`/tools/`、`/sites/`、`/changelog/`、`/download/`、`/contact-us/`、`/privacy-policy/`、`/terms-and-conditions/`、`/static/` 等所有现有目录和今后新增的任意文件夹、子文件夹与文件。
- 支撑上述页面运行的维护者自建后端（例如 `/horizons/` 页面调用的 Cloudflare Worker 接口）在提供服务所必需的范围内同样适用相关条款。
- 外部独立站点（主机名不在上述范围内的网站）不因为被链接而自动纳入本政策；其自身条款约束你对其的访问。第三方处理商为站内功能处理数据的角色见《隐私政策》。

## 2. 适用文本与不适用对象

本条款自动覆盖维护者有权许可、并以网站文本内容形式发布的**原创非代码文字**：例如 Chronicle 条目文字（含 `static/data/changelog.json` 中相同的条目标题与说明文字）、Blogs 原创文章正文、发布在本站的 Horizons 编辑与知识文章正文、原创项目说明与页面文案、本条款/《服务条款》/《隐私政策》中维护者的原创文字，以及其他以本网站政策发布的原创文案。不再要求逐项标注才纳入。

- **代码（仅软件代码适用开源许可）**：维护者原创的站点及服务实现代码（HTML/CSS/JavaScript、Python/shell 构建工具、Worker/服务端代码等）适用 [GNU AGPL-3.0](LICENSE)；若具体源码仓库的 `LICENSE` 或文件声明写明 `AGPL-3.0-only` 等具体版本形式，以该仓库完整许可证文本为准。AGPL 代码权利（包括商业使用、修改、分发及第 13 条对应源码义务）**不受本条款或 No Capture 限制**。
- **第三方与上游许可不变**：第三方代码、组件、上游原作、字体、KaTeX、图片、封面、音频、御神籤页图等保留各自许可证和权利声明。例如 `ACGMN-Grid` 中原作 `game-grid` 的部分仍按 `LICENSE` 附带的原作 MIT 声明处理，不能抹去上游权利。这里“代码只保留 AGPL”是指**维护者自己的原创代码许可策略**，不构成对第三方既有许可证的剥夺或改写。
- **仓库中已明示许可证的文档**：某个源码仓库以自身 `LICENSE` 或文件头明确把特定文档/文件按 AGPL 等许可发布时，你从该仓库取得的那份文件继续按原许可证使用；网站展示不会撤销已授予的权利。网站页面上阅读原创正文则按本条款取得有限浏览权限。
- **事实、日期与第三方引用**：日期和事实本身不受原创文字条款垄断，但数据库权利、第三方引文及引用来源的许可仍按实际权利处理。
- **加密档案**：两处加密档案的密文、解锁后内容及解密文件由各权利人保留所有权利，不适用代码开源许可，也不因本条款对普通文本的有限浏览权限而获得复制、传播或改编权。访问密码不构成再使用授权。另见[加密档案条款](https://hisoutenshi.uk/terms-and-conditions/#vaults)与[下载声明](https://hisoutenshi.uk/terms-and-conditions/#download-terms)。

## 3. All Rights Reserved 与 NC 的含义（重要）

- **默认保留所有权利**：普通访客默认只可浏览公开页面、进行普通超链接，以及在下文 Section A 允许范围内使用；除法定例外或书面许可外，没有概括性的复制、改编、翻译、转载、分发、再许可或商用授权。
- **这里的 NC 是 No Capture，不是 NonCommercial（非商业）**：指定的链接 `https://github.com/the-shop/mitnc` 当前发布的是 **MIT + No Capture License（MITNC-1.1）**。其中的 NC 指“不俘获 / 排除特定 AI 捕获行为”，用于约束符合 Section 2(a) 条件的 `Excluded Party`（排除方），并保留文本与数据挖掘（TDM）权利。它并不表示“只有非商业才能使用 AGPL 代码”，也不把文本变成自由内容。
- **代码与文本分离避免许可冲突**：MITNC 的完整版本带有 MIT 式宽授权，且其说明指出完整许可与 GPL/AGPL 不兼容；因此这里**只移植 MITNC-1.1 的 Section 1、Section 2（No Capture）及改编自 Section 3 的文本免责，移除 MIT 式宽授权**，把基底改为文本 All Rights Reserved。软件代码继续纯走 AGPL。

## 4. 你可以做什么（仅限非排除方，并受第 1、2 节约束）

1. 在浏览器或普通阅读器中阅读、观看公开文本，包括显示页面所必需的临时技术性缓存，但不得擅自转载或重新分发。
2. 以普通超链接指向公开页面的规范 URL，不做框架嵌套、不伪装来源、不暗示背书。
3. 作为独立的非排除方用户，为你自己的非排除方用途，把公开可访问的文本交给第三方 AI 服务做**仅限当前会话、即时（ephemeral）的阅读、总结或问答**——前提是该 AI 服务不会在该范围之外留存内容，也不会拿去训练、后训练、强化、蒸馏、评估或基准测试（详见下文 2(d)）。
4. 行使法律赋予的不可放弃权利及法定例外（如法定引用、适用的合理使用/公平处理等），且仅以法律允许的范围为限。法律允许以合同保留的权利均由维护者保留到最大合法限度。

除上述情况或事先取得维护者书面许可（`admin@hisoutenshi.uk`）外，请勿复制、改编、翻译、再发布、再分发或商业化利用原创文本。

## 5. No Capture 核心规则（摘自英文控制文本的中文导读）

- **TDM 保留**：明确保留所有文本与数据挖掘权利（包括欧盟《2019/790 指令》第 4(3) 条及全球同等法律），除不可放弃的法律要求外，仅允许非排除方在 Section A 或另行授权范围内进行。
- **谁是排除方（Excluded Party）**：其控制集团（Controlled Group）在公开第三方作品（含基础模型或合成数据）上训练、后训练或委托训练通用/基础 AI 模型，并对该模型、模型家族或后继者实施两类行为之一：(i) **不对称研究限制**（Asymmetric Research Restriction）——对公众模型通过策略、分类器或能力上限阻断或实质削弱合法科学、软件、防御安全或 AI/ML 研究，同时内部或特权模型不受该限制；(ii) **不对称 VIP 门控**（Asymmetric VIP Gating）——向受邀、酌情审查、政府指定或独家合作群体提供通用前沿模型或能力层级，却不按实际可获得、非歧视的公开条款向公众提供实质等价能力。员工、承包商仅在为该集团行事期间算入；云分销商、市场或托管中介仅在为排除方托管、微调、评估、运营、商业分发触发条件的模型、或向其提供训练/评估数据期间和范围内算入。
- **安全港（Safe Harbors）**：完整沿用 MITNC-1.1 Section 2(b) 的六项条件（公开不受限权重、严格针对违法行为/CSAM/非自愿私密影像/CBRN/未授权主动网络攻击或恶意软件且非借口的窄安全护栏、强制制裁与出口管制或法律约束、单一模型家族一次最长 90 天非商业预发布测试/红队/发布窗口且到期后公开可用/开放权重或永久撤回、仅限 2(a)(ii) 的内部模型/发表前最长 180 天非商业学术同行评审检查点/以客户自有数据为主的定制垂直模型/窄域防御网络或生物审查项目、以及公开定价/配额/客观容量排队）。英文条款中这些安全港里的 “non-commercial” 只是 MITNC 原文判定条件，不改变本政策非 NonCommercial 的性质。
- **排除用途（Excluded Uses）**：对排除方以及由其为排除方运行的爬虫、流水线、框架、模型或服务，保留所有可保留权利，禁止其访问、复制、抓取、摄取、训练、后训练、强化、蒸馏、评估、基准测试、生成合成数据、修改、分发或以任何目的使用 Covered Artifact（法律绝对禁止限制的特定行为除外）。`Covered Artifact` 指文本作品、其实质性部分或直接改编，以及包含或派生自它的任何数据集、训练语料、合成语料、基准测试或模型参数/微调权重（独立第三方材料或普通商业中无关终端应用除外）。
- **不得转交 / 独立用户 / 善意**：任何人不得利用本政策许可向排除方转授权、转让、出售、策划或明知而供应 Covered Artifact；单纯公开托管本身不构成违约。独立非排除用户按 Section A 把公开文本发给第三方 AI 服务自用是允许的，该服务只可为用户执行会话级即时推理、瞬时提示缓存及法律要求的安全与滥用日志，本政策不授予该服务通过其服务条款超越该范围留存或作其他排除用途的权利。与未公开宣布为排除方的对象进行善意往来且不知情、未收到书面通知的非排除方不构成违约。
- **身份翻转、补救与终止**：实体成为排除方后，其本政策权限立即向将来终止；其及整个控制集团持续排除，直到所有触发行为连续 30 天公开可验证地得到纠正（例如满足 2(b)(i)），中介方在满足原条款所列条件后恢复；先前合规副本不因后来身份变化而追溯侵权。任何违反第 1 节或第 2 节的行为终止违约方在本政策下的权限；非排除方因非故意违约在收到书面通知后 30 天内补救的，可恢复权限；合规下游接收方不受影响。部分条款不可执行时其余条款继续有效，且在法律允许范围内不向排除方转移权限。

## 6. 署名与许可标识格式

凡在本政策、Section A 或法定许可下制作或分发的副本或实质部分，在法律要求或与本政策一致的范围内，必须保留版权行、`SPDX-License-Identifier: LicenseRef-ARR-MITNC-NC-1.1`、指向本条款完整英文文本的链接或完整副本、以及作者关联的署名或权利管理信息；不得移除或篡改受 17 U.S.C. § 1202(c) 或同等法律保护的版权管理信息/电子权利管理信息。

示例：

```text
Copyright (c) 2026 Hisou-Tenshi (GitHub: Hisou-Tenshi)
SPDX-License-Identifier: LicenseRef-ARR-MITNC-NC-1.1
Rights-Reserved: All rights reserved; TDM rights reserved (EU 2019/790 Art. 4(3)); MITNC No Capture applies
Source: https://hisoutenshi.uk/<规范路径>
```

## 7. 来源、改写边界与既往许可

- No Capture 部分改写自 [the-shop/mitnc](https://github.com/the-shop/mitnc) 仓库的 `MITNC-1.1`（`Copyright (c) 2026 The Shop`）的 Section 1、Section 2，免责声明改编自其 Section 3。改写点包括：把 `Work`（原文涵盖 software/source code/prose/datasets/weights 等）限定为原创文本 `Text Work`；删除 MIT 式概括使用/出售/修改授权，改为 Section A 的窄权限与法定权利；将 2(d) 中“licensee”的表述对齐到独立非排除用户的即时会话 AI 阅读；将许可证标识设为自定义 `SPDX-License-Identifier: LicenseRef-ARR-MITNC-NC-1.1`（`LicenseRef-` 形式表示非 SPDX 官方收录条目）。
- 本政策是文本内容与托管服务条款的一部分，**不是 OSI 认可的开源许可证**，也不覆盖 AGPL 代码。
- 既往版本下已向合法接收者不可撤销地授予的权利不因本次修订而追溯撤销；但本网站不再依据旧政策授予任何新的文本许可，也不授予任何其他开放内容许可。
- 文本按“现状”提供，不保证准确、完整或适合专业决策，并在适用法律允许的最大范围内排除默示担保与特定责任（详见英文 Section 3 及《服务条款》免责声明；不可排除的责任不受影响）。

---

## Authoritative English text / 英文控制文本

### All Rights Reserved + No Capture for Text (ARR-MITNC-NC-1.1)

Licence identifier: `SPDX-License-Identifier: LicenseRef-ARR-MITNC-NC-1.1` (a custom LicenseRef identifier, not an official SPDX licence entry and not an OSI open-source licence). The NC provisions below are adapted from MITNC-1.1, Copyright (c) 2026 The Shop, source: [https://github.com/the-shop/mitnc](https://github.com/the-shop/mitnc) (Sections 1 and 2, with the disclaimer adapted from Section 3). Only the No Capture conditions are adapted; MITNC’s broad MIT-style permission grant is **not** adopted here. In MITNC, NC means **No Capture**, not NonCommercial.

**Default status: All Rights Reserved.** Except for the narrow baseline permissions in Section A below, statutory rights that apply by law, or separate written permission from the copyright holder, all rights in covered Text Works are reserved. No general permission is given to reproduce, adapt, translate, publish, distribute, sublicense, sell or create derivative works from them. Nothing in this section restricts rights in software licensed under AGPL or imposes conditions on AGPL-licensed code.

**Covered Text Works.** This policy applies to original non-code text and prose for which the operator holds the rights and which is published by or for the operator as Website content: for example original Chronicle entry text, original prose in Blogs, Horizons editorial and knowledge articles published on this Website, original project and page descriptions, the operator’s original prose in these Terms and the Privacy Policy, and other original editorial prose published under this Website policy. It applies automatically across the root domain and all current and future subdomains and folders described in [Scope and Coverage](#coverage). It does not cover dates or facts as such, third-party quotations (which remain subject to their own rights), software and UI code, images, recordings, fonts, third-party assets, or the encrypted vaults and vault files (which remain strictly All Rights Reserved under [Encrypted Vaults](#vaults)).

**Source-repository texts with an express licence.** Where a separate source repository expressly distributes a file or documentation under AGPL or another stated licence (for example a file carrying its own licence header or notice), that licence continues to govern your use of that file from the repository. Displaying or linking such material on this Website does not revoke permissions already granted under it, and downloading Website prose from a page is not downloading an AGPL-licensed code file.

### Section A. Baseline permissions for non-Excluded parties (subject to Sections 1 and 2)

Subject always to Section 1 (notice and CMI), Section 2 (No Capture exclusion and reservation of rights, including Section 2(e) termination and cure), and any item-specific notice, a person or entity that is not an Excluded Party may:

- read, view and listen to publicly accessible Text Works in a browser or ordinary reading client, including transient technical caching and rendering strictly needed to display them, without republishing or redistributing copies;
- link to the canonical URL of a public page as an ordinary hyperlink, without framing, disguising the source or implying endorsement;
- for an independent non-Excluded user’s own non-Excluded purposes, make a publicly accessible Text Work available to a third-party AI service solely for ephemeral session-scoped reading, summarisation or question-answering for that user, strictly within Section 2(d) (the service obtains no right to retain it beyond that scope or to train, post-train, reinforce, distill, evaluate or benchmark on it); and
- exercise non-waivable rights and statutory exceptions (such as legally permitted quotation or applicable fair-dealing rights) to the extent the applicable law grants them. Except where law makes a right non-waivable, no other copying, adaptation, translation, republication, redistribution or commercial exploitation of text is permitted without prior written permission from the copyright holder.

### Section 1. Notice, CMI, and flow-down (adapted from MITNC-1.1 Section 1)

Every copy or substantial portion of a Text Work made or distributed under this policy, Section A, or statutory permission (where notice retention is required by or consistent with law) must keep the copyright notice (`Copyright (c) <year> Hisou-Tenshi (GitHub: Hisou-Tenshi)` or the applicable item-specific copyright notice), the licence identifier `SPDX-License-Identifier: LicenseRef-ARR-MITNC-NC-1.1`, a link to or copy of this entire text policy (including Section A, this Section 1 and Section 2), and any attribution or rights-management identifier the author links to it. Where protected as copyright management information (17 U.S.C. § 1202(c)) or electronic rights-management information, none of it may be removed or altered in copying, scraping, ingestion, or distribution. "Covered Artifact" means the Text Work, any substantial portion or direct adaptation of it, and any dataset, training corpus, synthetic training corpus, benchmark, or model parameters or fine-tuned weights incorporating or derived from it (not independent third-party material or unrelated end-user apps in ordinary commerce). Redistributed or sublicensed Covered Artifacts remain subject to this policy and these No Capture conditions to the extent permitted by law. Rights under this policy to Excluded Parties are void absent written terms with the copyright holder.

### Section 2. No Capture exclusion and reservation of rights (adapted from MITNC-1.1 Section 2)

This Section limits Section A and any separate permission under this policy. All text and data mining rights are expressly reserved (including EU Directive 2019/790 Art. 4(3) and equivalent laws worldwide) and permitted only for non-Excluded parties within Section A or other express permission, except as non-waivable law requires. No copyright, database, or other right is granted to an Excluded Party, absent written terms with the copyright holder.

**(a) Excluded Party.** Any public or private entity whose Controlled Group trains, post-trains, or commissions a general-purpose or foundation AI model on publicly available third-party works (directly or via base models or synthetic data) and, for that model, its family, or successors:

- **(i) Asymmetric Research Restriction:** offers a public model that blocks or materially degrades lawful scientific, software, defensive security, or AI/ML research (including pretraining, architecture, tokenizer, optimizer, or scaling) by policy, classifier, or capability cap, while keeping an internal or privileged model free of that restriction or cap; or
- **(ii) Asymmetric VIP Gating:** externally offers or deploys a general-purpose frontier model or capability tier to an invitation-only, discretionarily vetted, government-selected, or exclusive partner group, but withholds substantially equivalent capabilities from the public on practically obtainable, non-discriminatory published terms ("Public Terms").

"Controlled Group" means the entity, its predecessors, assignors, successors and assigns, any entity controlling, controlled by, or under common control with it (by majority voting ownership or power to direct management or policies), and any coordinating joint venture or funded proxy. Excluded Parties also include (A) officers, directors, employees, contractors, and agents, solely while acting for such a Controlled Group; and (B) any third-party cloud distributor, marketplace, or hosting intermediary, solely while and to the extent it hosts, fine-tunes, evaluates, operates, or commercially distributes a model or service whose restriction or gating triggers Section 2(a)(i) or 2(a)(ii) for an Excluded Party, or supplies it training or evaluation data (never its unrelated products, open-source teams, or non-Excluded customer workloads).

**(b) Safe Harbors.** Conduct as to a model does not trigger Section 2(a) if the Controlled Group (i) publicly releases unrestricted weights of the uncapped or gated model (or a substantially equivalent one) for public use and research. Nor is an entity excluded solely for: (ii) narrow safeguards strictly against unlawful acts, CSAM, non-consensual intimate imagery, CBRN weapons, or unauthorized active cyberattacks or malware, never as a pretext for Section 2(a) conduct; (iii) mandatory sanctions, export controls, or binding law; (iv) one non-commercial pre-release testing, red-teaming, or rollout window of up to 90 consecutive days from earliest external access across a model family, not reset by renaming or relaunching, after which the model goes generally available, open-weight, or is permanently withdrawn; (v) for Section 2(a)(ii) only, strictly internal models, non-commercial academic peer-review checkpoints up to 180 days before publication, bespoke single-client vertical models trained predominantly on that client's proprietary data, or narrow single-domain defensive cyber or bio vetting programs, while the Controlled Group's general-purpose frontier models stay available on Public Terms; or (vi) Public Terms pricing, usage quotas, or objective capacity waitlists. The phrase "non-commercial" inside this Safe Harbors subparagraph is part of the adopted MITNC-1.1 safe-harbor criteria only and does not turn this policy into a NonCommercial licence.

**(c) Excluded Uses.** All reservable rights are reserved against any Excluded Party, and any crawler, pipeline, harness, model, or service run by or for one, to access, copy, scrape, ingest, train, post-train, reinforce, distill, evaluate, benchmark, generate synthetic data from, modify, distribute, or use any Covered Artifact for any purpose ("Excluded Uses"), except to the extent a specific act cannot lawfully be restricted.

**(d) No Pass-Through; Independent Users; Good Faith.** No person or intermediary may sublicense, transfer, sell, curate, or knowingly supply a Covered Artifact for use by an Excluded Party under permission from this policy; mere public hosting is not a breach. Notwithstanding any other provision of this policy, an independent non-Excluded user may send or make available a publicly accessible Text Work to any third-party AI service for its own non-Excluded purposes under Section A, and that service may only perform ephemeral session-scoped inference, transient prompt caching, and legally required security and abuse logging strictly for that user (transient tokenized caches need not retain notices). No right is granted by us to that service, including via its terms of service, to retain it beyond that scope or for any other Excluded Use. Non-Excluded persons are not in breach for good-faith dealings with a party not publicly announced as an Excluded Party, absent actual knowledge or written notice.

**(e) Status Flip, Exit Ramp, Termination, Severability.** On becoming an Excluded Party, an entity’s permissions under this policy end immediately and prospectively: no permissions in later versions and no new or continuing Excluded Use on any copy, though its earlier compliant copies do not retroactively infringe by reason only of later status. It and every member of its Controlled Group, including later-formed ones, stay excluded (within any Section 2(a)(A)–(B) limit) until 30 consecutive days of publicly verifiable cure of all triggering conduct (for example, satisfying Section 2(b)(i)); a Section 2(a)(B) intermediary is cured 30 consecutive days after ceasing the covered activity, or when its principal completes its cure; prospective permissions then resume automatically, without excusing prior infringement or overriding an uncured breach termination. Any breach of Section 1 or Section 2 ends the breaching party’s permissions under this policy; a non-Excluded person curing an unintentional breach within 30 days of written notice is reinstated. Compliant downstream recipients acting within Section A are unaffected. If any term is unenforceable, the rest survives and no permission passes to any Excluded Party, as far as lawful.

### Section 3. Disclaimer for text content (adapted from MITNC-1.1 Section 3)

TEXT WORKS ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT, AND WITHOUT ANY PROMISE OF ACCURACY OR FITNESS FOR PROFESSIONAL DECISIONS. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE AUTHORS AND COPYRIGHT HOLDERS ARE NOT LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE TEXT WORKS OR THEIR USE, SUBJECT TO NON-EXCLUDABLE LIABILITY AND MANDATORY LAW.

**Separate written permission and attribution.** For uses outside Section A, contact [admin@hisoutenshi.uk](mailto:admin@hisoutenshi.uk?subject=Text%20licensing%20request). Any written permission granted by us remains subject to No Capture unless the written instrument expressly states otherwise. A typical notice for permitted sharing is: `© 2026 緋想天子（GitHub: Hisou-Tenshi） · All Rights Reserved · SPDX-License-Identifier: LicenseRef-ARR-MITNC-NC-1.1 · Source: <canonical URL>`. Prior versions’ licences that were already irrevocably granted to lawful recipients are not retroactively revoked by this revision, but this Website grants no new text licence under any earlier policy and no other open-content licence.
