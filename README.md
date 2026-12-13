# WYW Reusable Libraries

A collection of small, independent Python libraries for temporal data, evidence-aware memory records, reviewable distillation proposals, model-provider contracts, and conservative text redaction.

本仓库提供一组轻量、可独立复用的 Python 基础库，涵盖时间语义、带证据来源的记忆记录、需经人工审核的蒸馏提案、模型服务提供方接口，以及保守型文本脱敏工具。

時間情報、根拠を追跡できるメモリレコード、人による確認を前提とした蒸留提案、モデルプロバイダー向けインターフェース、保守的なテキストマスキングを扱う、小規模で独立利用可能な Python ライブラリ集です。

---

## 中文

### 包含的库

| 包名 | 用途 |
| --- | --- |
| `wyw-temporal` | 时区感知的时间原语，明确区分事件发生时间与系统记录/获知时间。 |
| `wyw-memory` | 带有认知状态标签和来源引用的不可变记忆声明。 |
| `wyw-distillation` | 带来源引用、需要用户明确确认的蒸馏提案数据结构。 |
| `wyw-providers` | 与具体厂商无关的模型描述、适配器协议和注册表。 |
| `wyw-redaction` | 对常见凭据和联系方式进行第一轮启发式脱敏。 |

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

| Package | Purpose |
| --- | --- |
| `wyw-temporal` | Timezone-aware primitives that distinguish event time from record/knowledge time. |
| `wyw-memory` | Immutable memory claims with explicit epistemic labels and source references. |
| `wyw-distillation` | Source-linked distillation proposal records that require explicit user confirmation. |
| `wyw-providers` | Provider-neutral model descriptors, adapter protocol, and registry. |
| `wyw-redaction` | Heuristic first-pass redaction for common credentials and contact patterns. |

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

| パッケージ | 用途 |
| --- | --- |
| `wyw-temporal` | イベント発生時刻と記録・認識時刻を区別する、タイムゾーン対応の時間プリミティブ。 |
| `wyw-memory` | 認識上の状態ラベルと情報源への参照を持つ、不変のメモリクレーム。 |
| `wyw-distillation` | 情報源への参照を保持し、ユーザーによる明示的な確認を必要とする蒸留提案。 |
| `wyw-providers` | 特定ベンダーに依存しないモデル記述、アダプタープロトコル、レジストリ。 |
| `wyw-redaction` | 一般的な認証情報や連絡先パターンを対象とする、初期段階のヒューリスティックなマスキング。 |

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
