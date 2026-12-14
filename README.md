# WYW Reusable Libraries

A collection of small, independent Python libraries for temporal data, evidence-aware memory records, reviewable distillation proposals, model-provider contracts, and conservative text redaction.

**Project introduction:** https://wyw.veyino.org

本仓库提供一组轻量、可独立复用的 Python 基础库，涵盖时间语义、带证据来源的记忆记录、需经人工审核的蒸馏提案、模型服务提供方接口，以及保守型文本脱敏工具。

時間情報、根拠を追跡できるメモリレコード、人による確認を前提とした蒸留提案、モデルプロバイダー向けインターフェース、保守的なテキストマスキングを扱う、小規模で独立利用可能な Python ライブラリ集です。

---

## 中文

### 包含的库

| 包名 | 解决的问题 | 适用场景与主要能力 |
| --- | --- | --- |
| `wyw-temporal` | 一件事“何时发生”与系统“何时记录/得知”不是同一个时间。 | 用于聊天记录整理、事件时间线和迟到信息回填。提供带时区的 ISO-8601 时间解析，以及分别保存 `event_time` 与 `recorded_at` 的 `TimelineStamp`；拒绝没有明确时区偏移的时间值，不擅自补日期或时区。 |
| `wyw-memory` | 记忆条目需要说明它是观察到的、用户转述的、推断的，还是未知的。 | 用于构建可审查的结构化记忆。`MemoryClaim` 保存声明内容、认知状态、来源引用、可选置信度和用户批准标记；避免把推断与已知事实混为一谈。 |
| `wyw-distillation` | 从长对话或资料提炼出的候选记忆，不应未经确认就直接成为正式记忆。 | 用于“提取候选内容 → 展示来源 → 等待用户确认”的蒸馏流程。`DistillationProposal` 保存摘要、至少一个来源引用和提案状态；它只表达提案，不负责写入或修改记忆库。 |
| `wyw-providers` | 应用不应把业务逻辑绑定到某一家模型服务商，也不应把密钥混入模型元数据。 | 用于接入或切换不同模型服务。提供 `ModelDescriptor`、服务状态、`ProviderAdapter` 协议和 `ProviderRegistry`；适配器负责列出模型与健康检查，密钥由独立的凭据管理层处理。本包不包含厂商 SDK。 |
| `wyw-redaction` | 对外分享文本前，需要先识别并遮盖一部分常见敏感字符串。 | 用于日志、摘录或导入文本的初步清理。`redact_text()` 可替换识别到的 Bearer/API token、邮箱和类似电话号码的数字串。它是启发式预处理，不是匿名化方案，可能漏检或误伤普通数字。 |

这些包可以独立使用，也可以按数据处理流程组合：先用 `wyw-redaction` 做初步清理，再用 `wyw-temporal` 规范时间、用 `wyw-memory` 表达带证据的声明，最后由 `wyw-distillation` 组织待确认的候选记忆；需要调用模型服务时，再通过 `wyw-providers` 抽象服务商差异。这个组合只是参考，各包之间没有强制运行时依赖。

### 设计原则

- **边界清晰：** 每个包均可独立安装和使用；应用层可以按需组合。
- **来源可追溯：** 记忆声明和蒸馏提案保留来源引用，不把推断伪装成已观察事实。
- **人工确认：** 蒸馏提案本身不会静默写入或修改记忆。
- **凭据隔离：** Provider 元数据不承载 API Key、访问令牌或其他秘密。
- **谨慎处理隐私：** 脱敏工具仅用于初步处理，不承诺完整匿名化。

### 环境与测试

- Python 3.9 或更高版本。
- 运行时仅依赖 Python 标准库。
- 各包分别维护自己的 `pyproject.toml`，可按需单独安装。

在仓库根目录运行基础测试：

```sh
./scripts/test.sh
```

### 范围与隐私

本仓库是可复用库的公开分发边界，不是完整应用仓库。它只包含上述库的源代码、包文档、必要的项目元数据和基础测试。应用实现、用户内容、导入记录、数据库、运行状态、部署配置、日志和凭据不属于本仓库的公开范围。

### 版本状态

当前包版本为 `0.1.0`，属于基础接口版本。API 和行为仍可能在后续版本中调整。脱敏功能采用启发式规则，不能替代人工审查或完整的隐私保护流程。

### 许可证

GPL-3.0-only，详见 [LICENSE](LICENSE)。

---

## English

### Packages

| Package | Problem it addresses | Typical use and main capabilities |
| --- | --- | --- |
| `wyw-temporal` | An event's occurrence time can differ from when an application records or learns about it. | Useful for conversation imports, event timelines, and late-arriving information. Parses timezone-aware ISO-8601 values and provides `TimelineStamp` to keep `event_time` separate from `recorded_at`. It rejects timestamps without an explicit UTC offset and does not invent missing dates or zones. |
| `wyw-memory` | A memory item should distinguish direct observation, user-reported information, inference, and unknowns. | Useful for reviewable structured memory. `MemoryClaim` stores the claim, epistemic status, source references, optional confidence, and an approval flag, helping prevent inference from being presented as established fact. |
| `wyw-distillation` | Candidate facts extracted from long conversations or documents should not become permanent memory without review. | Useful for a workflow of extracting candidates, showing their sources, and waiting for user confirmation. `DistillationProposal` stores a summary, at least one source reference, and a proposal status. It models proposals; it does not write to or mutate a memory store. |
| `wyw-providers` | Application logic should not be tightly coupled to one model vendor, and credentials should not be mixed into model metadata. | Useful when integrating or switching model services. It defines `ModelDescriptor`, provider status labels, the `ProviderAdapter` protocol, and `ProviderRegistry`. Adapters list models and perform health checks; secrets belong in a separate credential-management layer. No vendor SDKs are included. |
| `wyw-redaction` | Text shared externally may need a preliminary pass to mask common sensitive strings. | Useful for initial cleanup of logs, excerpts, or imported text. `redact_text()` replaces recognized Bearer/API tokens, email addresses, and phone-like numeric strings. This is heuristic preprocessing, not anonymization; it can miss sensitive data or redact ordinary numbers. |

The packages can be used independently or composed in a data workflow: apply `wyw-redaction` for an initial cleanup, normalize timestamps with `wyw-temporal`, represent evidence-aware claims with `wyw-memory`, and prepare reviewable candidates with `wyw-distillation`. Use `wyw-providers` when model-service integration is needed. This is an example composition, not a mandatory pipeline; the packages have no forced runtime dependency on one another.

### Design principles

- **Clear boundaries:** Each package is independently installable; applications can compose them as needed.
- **Traceable provenance:** Memory claims and distillation proposals retain source references instead of presenting inference as observed fact.
- **Explicit approval:** A distillation proposal does not silently write to or mutate a memory store.
- **Credential separation:** Provider metadata does not contain API keys, access tokens, or other secrets.
- **Privacy-conscious handling:** Redaction is a preliminary aid, not a guarantee of anonymization.

### Requirements and tests

- Python 3.9 or newer.
- Runtime dependencies are limited to the Python standard library.
- Each package has its own `pyproject.toml` and can be installed independently as needed.

Run the foundation test suite from the repository root:

```sh
./scripts/test.sh
```

### Scope and privacy

This repository is the public distribution surface for the reusable libraries, not the complete application repository. It contains only the library source code, package documentation, minimal project metadata, and foundation tests. Application implementation, user content, imported records, databases, runtime state, deployment configuration, logs, and credentials are outside the public repository's scope.

### Version status

All packages are currently at version `0.1.0`, representing an initial foundation API. APIs and behavior may change in later releases. Redaction uses heuristic patterns and must not be treated as a substitute for manual review or a comprehensive privacy process.

### License

GPL-3.0-only. See [LICENSE](LICENSE).

---

## 日本語

### パッケージ

| パッケージ | 解決する課題 | 主な用途と機能 |
| --- | --- | --- |
| `wyw-temporal` | 出来事が発生した時刻と、アプリケーションが記録・認識した時刻は異なる場合があります。 | 会話データの取り込み、イベントタイムライン、後から届いた情報の整理に使用します。タイムゾーン付き ISO-8601 の解析と、`event_time` と `recorded_at` を分けて保持する `TimelineStamp` を提供します。UTC オフセットのない時刻は拒否し、不明な日付やタイムゾーンを推測しません。 |
| `wyw-memory` | 記憶項目では、直接観察した情報、ユーザーからの報告、推論、不明な情報を区別する必要があります。 | 検証可能な構造化メモリの構築に使用します。`MemoryClaim` は内容、認識状態、情報源への参照、任意の確信度、ユーザー承認フラグを保持し、推論を確定事実として扱うことを防ぎます。 |
| `wyw-distillation` | 会話や文書から抽出した候補情報を、確認なしに正式な記憶へ登録すべきではありません。 | 候補の抽出、出典の提示、ユーザー確認を待つ蒸留フローに使用します。`DistillationProposal` は要約、少なくとも一つの出典参照、提案状態を保持します。提案を表現するものであり、メモリストアへの書き込みや変更は行いません。 |
| `wyw-providers` | アプリケーションのロジックが特定のモデル提供元に強く依存したり、認証情報がモデルのメタデータに混在したりすることを避けます。 | 複数のモデルサービスの統合や切り替えに使用します。`ModelDescriptor`、プロバイダー状態、`ProviderAdapter` プロトコル、`ProviderRegistry` を提供します。アダプターはモデル一覧とヘルスチェックを実装し、秘密情報は別の認証情報管理層で扱います。ベンダー SDK は含みません。 |
| `wyw-redaction` | 外部共有前のテキストから、一般的な機密文字列を事前にマスキングする必要があります。 | ログ、抜粋、インポートしたテキストの初期処理に使用します。`redact_text()` は検出した Bearer/API トークン、メールアドレス、電話番号に似た数字列を置換します。これはヒューリスティックな前処理であり、匿名化ではありません。機密情報を見逃したり、通常の数字を誤って置換したりする可能性があります。 |

各パッケージは単独でも利用でき、データ処理フローに組み合わせることもできます。例えば、`wyw-redaction` で初期マスキングを行い、`wyw-temporal` で時刻を正規化し、`wyw-memory` で根拠付きの情報を表現し、`wyw-distillation` で確認待ちの候補を作成します。モデルサービスとの連携には `wyw-providers` を利用できます。これは組み合わせ例であり、必須の処理順序ではありません。各パッケージ間に強制的な実行時依存関係はありません。

### 設計原則

- **明確な境界：** 各パッケージは個別にインストールでき、アプリケーション側で必要に応じて組み合わせられます。
- **出典の追跡可能性：** メモリクレームと蒸留提案は情報源への参照を保持し、推論を観察済みの事実として扱いません。
- **明示的な承認：** 蒸留提案がメモリストアへ暗黙的に書き込んだり、内容を変更したりすることはありません。
- **認証情報の分離：** プロバイダーのメタデータに API キー、アクセストークン、その他の秘密情報を含めません。
- **プライバシーへの配慮：** マスキング機能は事前処理の補助であり、完全な匿名化を保証しません。

### 動作要件とテスト

- Python 3.9 以上。
- 実行時の依存関係は Python 標準ライブラリのみです。
- 各パッケージは独自の `pyproject.toml` を持ち、必要に応じて個別にインストールできます。

リポジトリのルートディレクトリで、基礎テストを実行します。

```sh
./scripts/test.sh
```

### 公開範囲とプライバシー

このリポジトリは再利用可能なライブラリの公開配布用であり、アプリケーション全体を公開するものではありません。ライブラリのソースコード、各パッケージのドキュメント、最小限のプロジェクトメタデータ、基礎テストのみを含みます。アプリケーションの実装、ユーザーコンテンツ、インポート済みデータ、データベース、実行時状態、デプロイ設定、ログ、認証情報は公開対象外です。

### バージョン

各パッケージの現在のバージョンは `0.1.0` で、初期基盤 API として位置付けられています。今後のリリースで API や動作が変更される可能性があります。マスキング機能はヒューリスティックなパターンに基づくため、手動確認や包括的なプライバシー保護プロセスの代替として使用しないでください。

### ライセンス

GPL-3.0-only。詳細は [LICENSE](LICENSE) を参照してください。
