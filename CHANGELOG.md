# Changelog

## Unreleased

## 0.9.1 — Preview · 2026-12-20

- Fix Conn Desktop freezing when interactive Codex CLI probes terminal modes at startup. Keep the existing desktop browser target and avoid the syntax minification that left xterm's mode-query handler with an undefined variable.
- Add a regression using the production desktop bundling settings. It checks both mode replies and that later terminal output remains visible.

한국어: Codex CLI를 실행할 때 터미널 모드 조회로 Conn 데스크톱 화면이 멈추던 문제를 수정했습니다. 배포와 같은 빌드 설정에서 조회 응답과 이후 화면 출력을 검증합니다.

## 0.9.0 — Preview · 2026-10-26

- Add **Reduce environment checks**, off by default. The local owner can explicitly reduce environment-only review for one exact connection in the current session for 15 minutes, with a visible target-unverified countdown and Stop control. The decision stays in memory and cannot be created or extended by an agent.
- Limit reduction to documented simple query commands; other commands and unsupported syntax keep review. Preserve risk confirmation, deny rules, Privacy, participation, collaboration modes, control leases and existing input recovery. Pending approval cards are never automatically approved. Existing category allowances do not turn this option into blanket command approval.
- Recheck queued commands before PTY input. Expiry, stop, disconnect/reconnect, sharing, profile/policy or observed transport changes and human takeover revoke the decision; ordinary lease expiry preserves the decision but still blocks input without a lease. Running processes are not killed.
- Final execution targets and internal transitions remain unverified. Nested remote host changes may be undetectable; this feature does not verify target identity.

한국어: **환경 확인 줄이기**를 추가했습니다. 기본 OFF이며 로컬 소유자가 직접 동의하면 현재 세션·정확한 연결의 지원되는 단순 조회 명령에 한해 환경 확인만 15분 동안 줄입니다. 대상 미검증·남은 시간·종료 버튼을 표시하고 메모리에만 유지하며, 에이전트는 생성·연장할 수 없습니다. 위험 명령·명시 deny·해석 불가 문법·Privacy·참여 권한·기존 모드·제어 lease·입력 복구는 유지하고, 대기 승인 카드를 자동 승인하지 않습니다. 큐 명령을 실제 입력 직전에 재검증하며 만료·철회·문맥 변경·사용자 takeover 시 실행하지 않습니다. lease 자연 만료는 grant를 보존하지만 입력에는 유효 lease가 필요합니다. 중첩 원격 연결의 최종 호스트 전환을 감지하지 못할 수 있으며 대상 신원 검증을 보장하지 않습니다.

Validation and limits: automated core regressions cover fixed monotonic expiry, connection scope, nonrenewing reads, owner-only creation, command risk and syntax, pending approvals, retained input, queued-command revalidation, policy/profile/sharing changes, and lease expiry versus human takeover. Production Linux Chromium UI/PTY/MCP flows verify acknowledgement, countdown, stop, reload and reconnect in disposable sessions. Native packaging, signing and exact-release artifact checks are recorded separately. macOS/Windows interactive behavior and installed-app upgrades were not exercised locally. Local native compilation requires GTK development libraries that are unavailable in this execution environment; full-repository fmt and strict Clippy also report pre-existing formatting/lint issues.

한국어: 고정 단조시계 만료·연결 범위·조회 비갱신·소유자 전용 생성·위험/문법 확인·대기 승인·입력 잔존·큐 재검증·정책/프로필/공유 변경·lease 자연 만료와 인간 takeover 차이를 자동 검증했습니다. 격리된 Linux Chromium 실제 UI/PTY/MCP에서 동의·남은 시간·종료·재진입·재접속을 검증하며, 배포 산출물·서명 검증은 별도 기록합니다. Mac/Windows 대화형 검증·설치 앱 업그레이드는 로컬에서 수행하지 않았습니다. 실행 환경에 GTK 개발 라이브러리가 없어 로컬 네이티브 빌드는 제한되며, 전체 fmt·엄격 Clippy에는 기존 포맷/린트 문제가 남아 있습니다.

## 0.8.9 — Preview · 2026-09-30

- Keep agent connections accessible through a compact session-header summary and a keyboard-accessible list. Preserve distinct connections with repeated names, show full long names, and keep the close control visible.
- Remove inherited AppImage runtime paths from host-side terminal children while preserving host paths and explicit profile overrides. Host commands such as Flatpak no longer load the desktop bundle's libraries.
- Add production UI/PTY/MCP regressions for empty Readline edits, retained human input, connection overflow, resizing, disconnects and session controls. Make the Readline fixture independent of the test runner's terminal type.

한국어: 세션 헤더의 에이전트 연결을 대표 이름과 추가 연결 수로 요약하고, 키보드로 열 수 있는 목록에서 긴 이름과 같은 이름의 개별 연결을 확인할 수 있게 했습니다. 닫기 버튼을 보존하고, AppImage 실행 경로가 공유 셸에 유출되지 않도록 사용자 경로·프로필 재정의를 유지하며 복원합니다. 빈 입력·남은 인간 입력·배지 overflow·창 크기·연결 해제·세션 조작의 실제 UI/PTY/MCP 회귀 검증을 추가했습니다.

Validation and limits: 292 Rust tests, 68 UI tests, 15 production UI/PTY/MCP regressions and 10 existing collaboration scenarios passed. Ubuntu 26.04.1 x86_64 native GTK/WebKit checks used a locally built 0.8.8 debug AppImage containing these fixes, real PTYs and bundled MCP connections on a virtual X11 display. Seven connections with repeated/long names stayed accessible at 720/1120/1280/1920px; keyboard focus, disconnects, Flatpak startup and retained human input were checked. Release asset signing/checksums are verified separately. macOS interactive behavior, Wayland/fractional scaling and installed-app upgrades were not tested in this run. The original human-input defect was fixed in 0.8.7; this patch adds regression coverage.

한국어: Rust 292개·UI 68개·실제 UI/PTY/MCP 회귀 15개·기존 협업 10개를 통과했습니다. Ubuntu 26.04.1 x86_64에서 이번 수정이 포함된 로컬 0.8.8 debug AppImage를 가상 X11 환경의 네이티브 GTK/WebKit·실제 PTY·번들 MCP로 검증했습니다. 중복·긴 이름의 연결 7개, 720~1920px 창, 키보드·연결 해제·Flatpak·남은 인간 입력 보호를 확인했습니다. 정식 산출물 서명·체크섬은 별도로 검증합니다. Mac 대화형 동작·Wayland·소수 배율·설치 앱 업그레이드는 이번 실기 검증 범위에 포함하지 않았습니다. 기존 인간 입력 결함은 0.8.7에서 수정됐고 이번 패치는 회귀 검증을 추가합니다.

## 0.8.8 — Preview · 2026-09-23

- Keep the complete agent command through supported cursor edits, including wrapped input and colored/wide prompts. History, completion and uncertain edits no longer let a screen-row fragment determine approval for a different physical command.
- Separate cancelling permission from clearing terminal input. A confirmed idle shell is interrupted and observed before reuse; other foreground programs retain the visible line for explicit recovery. New agent commands cannot silently attach to that remainder. Human typing cancels review and takes over the visible line.
- Return PTY write/flush failures as an uncertain outcome without replaying input. Publish a new terminal size only after the local PTY confirms it, and surface resize failures.
- Ignore obsolete screen-restoration callbacks. A delayed restoration shows an input-paused status and an explicit screen recovery action. Add real Vim edit/save, reconnect and long-buffer regressions.

한국어: 긴 명령과 색상·한글 프롬프트에서 커서를 편집한 뒤에도 승인 대상 전체 명령을 보존합니다. 불확실한 히스토리·자동완성 결과를 화면 한 행으로 추정해 실행하지 않습니다. 권한 취소와 입력 정리를 분리해 거절 뒤 남은 문자열에 새 명령이 이어 붙지 않게 했으며, 사람 입력은 승인을 취소하고 보이는 입력을 직접 이어받습니다. PTY 입력·크기 변경 실패를 전달하고, 오래된 화면 복원 콜백을 무시하며, 복원 지연 시 상태와 복구 동작을 표시합니다.

Validation and limits: [release verification](docs/release-0.8.8-validation.md). Linux tests exercise the production common UI, real Rust PTYs, persistent MCP, disposable OpenSSH and real Vim. **The user's macOS Vim freeze and SSH gateway rendering issue have not been reproduced or confirmed fixed on that Mac.** Native build/signing/notarization and package checks are separate from interactive Mac acceptance. Remote prompt configuration, UTF-8 locale, physical IME and installed-app upgrades remain separate validation boundaries.

한국어: [검증 기록](docs/release-0.8.8-validation.ko.md)에 범위를 구분했습니다. **사용자 Mac의 Vim 무응답과 실제 SSH 게이트웨이 화면 문제를 해당 Mac에서 재현·해결했다고 주장하지 않습니다.** 배포 서명·공증·패키지 검사는 대화형 실기 검증과 다릅니다.

## 0.8.7 — Preview · 2026-09-23

- Ship the shared UI/runtime refactor: native and standalone web mount the same Svelte app and use the same Rust owner, input ordering, permission decisions and lifecycle. A Linux x64 web archive includes the host, matching MCP CLI and UI; it runs locally without a build toolchain.
- Distinguish shared-screen admission, shell control and command execution. Control requests expand from the Conn badge and collapse without granting or denying; command review stays below the terminal. Session-wide allowances require opening an explicit scope choice. Ordinary terminal letters no longer approve a newly arrived command request.
- Bind approval reasons and available choices to the request, preserve the command's risk label in uncertain shells, and recheck the shell context and policy before executing. Detect the actual foreground SSH executable on Linux/macOS so compound shell entries do not silently receive a different remote command policy.
- Recover input after visible Backspace/Delete/Ctrl-W/Ctrl-U erasure, including coalesced echoes. Empty cursor motion no longer blocks collaboration; Home followed by Ctrl-U keeps remaining input protected. No human command line or hidden input is reconstructed or logged.
- Include the macOS long-input PTY deadlock fix and keep queued output ahead of the process-exit notification. Linux desktop startup defaults to the compatible WebKit DMA-BUF path, honoring an explicit environment override.

한국어: 네이티브·웹의 공통 UI와 Rust 런타임을 배포합니다. 연결은 공유 화면 접근, 뱃지에서 펼쳐지는 요청은 입력 제어권, 하단 카드는 이번 명령 실행으로 구별합니다. 요청별 사유·승인 범위를 고정하고, 원격 환경 안내가 삭제 등 위험 사유를 덮어쓰지 않도록 했습니다. 빈 입력·커서 이동의 오판과 Home 후 Ctrl-U에 남는 입력의 보호를 함께 수정했습니다. Mac 긴 입력 교착 수정, 마지막 출력과 종료 알림의 순서 보장, Linux WebKit 시작 호환 설정도 포함합니다. Linux 독립 웹 패키지는 개발 도구 없이 로컬에서 실행할 수 있습니다.

Validation and limits: [release verification](docs/release-0.8.7-validation.md). The earlier macOS native audit covers the shared-runtime/deadlock changes at `5df5e36`; this release's new control UI and input-state fixes are additionally tested on Linux with the real Rust web host, common UI and persistent MCP. They have not been re-run interactively on macOS. The user's gateway, physical IME, native notification center and complete installed-app upgrades remain separate acceptance work. The output queue remains unbounded; the report records the measured finite-load test, not a guarantee for indefinitely stalled consumers.

한국어: [릴리스 검증 기록](docs/release-0.8.7-validation.md)에 자동 검사·브라우저·Mac 실기 범위를 구분했습니다. 새 제어 UI와 입력 판정을 Mac에서 다시 대화형 검증했다고 주장하지 않습니다. 사용자 게이트웨이·물리 IME·네이티브 알림·설치 앱 전체 업그레이드는 별도 인수 범위입니다.

## 0.8.6 — Preview · 2026-09-22

- Keep terminal dimensions and shell output in the same order when an approval bar opens and closes, including in a fixed window. This fixes reproduced stale sizes and cursor disagreement after delayed resizes and shell redraws while retaining the existing motion.
- Preserve JSON and other output exactly: a response without a trailing newline can share its last line with the next shell prompt. Regression coverage distinguishes this from lost newlines and incorrect wrapping.

한국어: 창을 고정한 상태에서 승인 바가 열리고 닫힐 때도 터미널 크기와 셸 출력을 같은 순서로 반영합니다. 모션은 유지하면서 지연된 크기 변경·화면 재출력으로 크기와 커서가 어긋나는 재현된 결함을 수정했습니다. JSON 등 실제 출력은 그대로 유지하며, 끝에 개행이 없어 프롬프트가 붙는 경우와 줄바꿈 오류를 구분해 검사합니다.

Validation: 259 Rust tests, 55 frontend tests, real SSH browser regressions and the 12-stage collaboration context harness passed. The same product code passed native Apple Silicon macOS 27.0 checks in an isolated ad-hoc debug app with real WebKit, Tauri IPC and loopback SSH: 18 approval cycles, including 12 rapid denials, and 38 full visible-grid/cursor comparisons passed. Human editing/takeover, session allowance, shell preservation and output-ending checks also passed. [Verification report](docs/ssh-input-review-results.md#native-macos-verification-of-pr-64).

Remaining coverage: ResizeObserver warnings remain (24 during the rapid-denial cycles), without persistent disagreement at the checked post-motion points. The user's actual remote environment, physical-keyboard IME and separate canonical `/bin/sh` wrapped-text behavior remain unverified or unresolved. Signed release artifacts and installed-app upgrades are separate from these debug-app results.

한국어: Rust 259개·프런트엔드 55개·실제 SSH 브라우저 회귀·협업 맥락 12단계를 통과했습니다. 같은 제품 코드를 Apple Silicon macOS 27.0의 별도 네이티브 디버그 앱과 실제 SSH에서도 확인했습니다. 승인 동작 18회(빠른 거부 12회 포함), 전체 화면·커서 비교 38회, 사람의 편집·제어권 회수, 세션 허용, 기존 셸 유지와 개행 구분이 통과했습니다. 빠른 거부 중 ResizeObserver 경고 24건은 남았지만 확인한 모션 종료 지점에서는 지속되는 불일치가 없었습니다. 사용자 실제 원격 환경·물리 키보드 IME·별도 canonical `/bin/sh` 현상은 미검증 또는 미해결이며, 배포 파일 서명·공증과 설치 앱 업데이트 검증은 별개입니다. [검증 보고서](docs/ssh-input-review-results.ko.md#pr-64-네이티브-macos-검증).

## 0.8.5 — Preview · 2026-09-22

- Restore policy-based Autopilot in POSIX SSH: ordinary commands run, risky commands request approval, and deny rules remain blocked. Remote paths are never inspected as host files.
- Make **Allow this session** work for SSH confirm rules and publish the allowance immediately. Programs requiring individual review explain that requirement instead of showing an inert button. The control indicator explains the selected collaboration mode.
- Stop resizing the underlying terminal when opening the modal settings sheet. The obsolete side-panel width animation repeatedly resized SSH line editors and corrupted long input/cursor placement.
- Keep approval actions visible while long command details scroll inside the common decision card.

한국어: POSIX SSH의 Autopilot에서 일반 명령은 자동 실행하고 위험 명령은 승인을 받도록 수정했습니다. 세션 허용은 해당 확인 규칙에 적용하고 즉시 표시하며, 명령별 검토가 필요한 경우에는 이유를 안내합니다. 모달 설정 뒤에서 남아 있던 터미널 너비 변경을 제거해 재현된 긴 입력·커서 깨짐을 수정했습니다. 긴 명령의 승인 내용은 카드 안에서 스크롤하고 승인 버튼은 계속 표시합니다.

Validation: 258 Rust tests, 48 frontend tests, 85 core/xterm comparisons, real SSH browser regressions and the 12-stage collaboration harness passed. On Apple Silicon macOS 27.0, the same product code was also exercised in an ad-hoc signed native debug app with real WebKit, Tauri IPC and loopback SSH: long input, cursor editing, approval/session allowances, takeover and original-shell return passed. Release artifact signing/notarization and installation checks are separate.

Remaining coverage: physical-keyboard Korean IME composition and the user's exact SSH setup remain unverified. WebKit emitted ResizeObserver warnings without a persistent mismatch in the checked steps. Other macOS versions, Windows interactive GUI and full installed-app upgrades remain open. [Validation report](docs/ssh-input-review-results.md).

한국어: Rust 258개·프런트엔드 48개·화면 비교 85회·실제 SSH 브라우저 회귀·협업 하네스 12단계를 통과했습니다. Apple Silicon macOS 27.0의 실제 WebKit·Tauri 디버그 앱과 SSH에서 긴 입력·커서 편집·승인·세션 허용·제어권 회수·원래 셸 복귀도 확인했습니다. 배포 파일 서명·공증과 설치 검사는 별도입니다. 실제 키보드 한글 IME 조합과 사용자의 정확한 SSH 환경은 미검증이며, ResizeObserver 경고가 관찰됐습니다. 다른 macOS 버전, Windows 대화형 UI와 설치된 앱의 전체 업그레이드 검증은 남아 있습니다. [검증 보고서](docs/ssh-input-review-results.ko.md).

## 0.8.4 — Preview · 2026-09-21

- Keep pending requests, active control and recent agent activity visible across tabs. Clicking a notice opens the exact terminal and request; opening or switching an agent's tab preserves the person's current selection.
- Let admitted agents without an available shell request terminal preparation. Choose an existing terminal, create a private one, or defer; sharing remains an explicit decision. Duplicate requests coalesce and dismissed requests have a short cooldown.
- Improve Observe navigation, lease-expiry guidance and reconnect instructions. Reconnect to the existing live shell by its stable ID; a new connection does not inherit sharing or control by name.
- Fix truncated and mismatched agent snapshots after resizing long wrapped output. Normal-screen reflow preserves text and attributes, alternate screens keep their layout, and Unicode width handling matches the tested UI output.

Validation: 254 Rust tests (one existing ignored test), 48 frontend tests, 12 stages in the production-UI/real-Rust browser harness and 85 core/xterm screen comparisons passed locally. See [implementation and validation](docs/collaboration-context-results.md). Native taskbar/Dock attention, minimized/multiple windows, Mac/Windows interactive collaboration, real SSH reconnect/reauthentication and installed-app upgrades remain unverified for this patch. Release CI, artifact signatures and notarization are checked separately.

한국어: 여러 탭의 대기 요청·제어 상태·최근 에이전트 작업을 함께 표시하고, 안내에서 정확한 셸과 요청으로 이동합니다. 에이전트가 다른 탭으로 이동해도 사람이 보는 탭은 유지합니다. 셸이 없는 에이전트는 준비를 부탁할 수 있으며, 새 셸도 비공개로 시작해 사람이 공유를 결정합니다. Observe 이동·제어 만료·기존 셸 재접속 안내를 개선하고, 긴 출력의 크기 변경 시 화면과 스냅샷이 달라지던 오류를 수정했습니다.

한국어: Rust 254개·프런트엔드 48개·실제 UI와 Rust 하네스 12단계·화면 교차 비교 85회를 통과했습니다. [구현·검증 결과](docs/collaboration-context-results.ko.md)에 범위를 기록했습니다. 네이티브 알림과 최소화·다중 창, Mac·Windows 대화형 협업, 실제 SSH 재접속·재인증, 설치된 앱의 업그레이드는 이번 패치에서 아직 검증하지 않았습니다.

## 0.8.3 — Preview · 2026-09-21

Validation: 246 Rust tests, 46 frontend tests, 78 release tests, production-App browser fixtures, the real Rust Harness collaboration flow and a real OpenSSH authentication/sharing regression passed locally. Interactive testing of this patch on macOS was not performed because the test Mac is offline; Linux/Windows native GUI acceptance and installed-app upgrade coverage also remain open. Release CI and signing checks are reported separately.

한국어: 로컬 Rust 246개·프런트엔드 46개·릴리스 78개 테스트, 실제 App 브라우저 검증·Rust Harness 협업 흐름·실제 OpenSSH 인증 및 공유 회귀 검증을 통과했습니다. 테스트 Mac이 꺼져 있어 이번 패치의 macOS 대화형 검증은 하지 않았습니다. Linux·Windows 네이티브 GUI 및 설치된 앱의 업그레이드 검증도 남아 있습니다.

- Connection approval stays actionable in private, empty, preparing and Settings views. Failed decisions remain retryable, and late snapshots cannot resurrect resolved requests.
- Sharing validates input, live participants, history resources and the selected revision before revoking external input. Failed transitions preserve the running shell and writer; stale selections require reloading.
- Centralize connection admission, cross-session control transitions, participation cleanup and typed UI state. Owner grants and hand-backs enforce one lease per connection; explicit take/release and process exit cancel pending work. Cards, keyboard and palette decisions share their request state.
- Add required browser collaboration regressions using the production App and real Rust Harness. [Implementation and validation](docs/collaboration-refactor-results.md); native platform acceptance remains open.

한국어: 비공개 화면에서도 연결 승인을 처리하고, 공유 실패 시 기존 셸과 외부 입력 권한을 유지합니다. 연결·참여·제어권·UI 상태의 책임을 분리했으며, 오래된 공유 선택은 다시 확인하게 합니다. [구현·검증 결과](docs/collaboration-refactor-results.ko.md)에 플랫폼별 남은 검증을 구분했습니다.

- Snapshots no longer carry the constant `imageUnavailable: true` field, a remnant of the optional PNG snapshots removed in 0.8.0. Snapshots remain text only.
- Removed the native OpenAI command suggestions preview, its provider settings and the OS credential-store key storage. Themes and the extension registry stay. A key saved earlier remains in the OS credential store under `dev.eggp.conn.model-provider` until you delete it there.

## 0.8.2 — Preview · 2026-09-20

- Conn's repository moved to `github.com/eggp-dev/conn`. The updater now looks for releases there and trusts both the new and the previous address, so older installations keep updating and this build does too. Install with one line: `brew install --cask eggp-dev/tap/conn` on macOS, or the install script on Linux.

## 0.8.1 — Preview · 2026-09-19

- Fix: typing while a command approval was pending left the approval alive with your keystrokes appended to the agent's typed line, so approving afterwards could run a line that was never reviewed. Human input now denies pending approvals and clears that line before your input reaches the shell.

## 0.8.0 — Preview · 2026-09-19

- **Breaking contract change from 0.7.0:** agents observe the current terminal grid of their shared session, parsed from PTY output in the core. Window focus, the visible tab, minimization, covering panels and renderer heartbeats no longer gate reading or writing. The `unattended` / `suspended` errors, `surface_invalidated`, `control_suspended` and `control_resumed` events, and the renderer frame publication commands are removed. Snapshots are text only: no screenshot, scrollback or owner scroll position.
- Unchanged protections: an agent stays bound to its own session and never follows the human's view; participation, mode, policy, approvals and the control lease still apply to every read and write; human typing takes control back; stopping sharing, removing a participant, disconnecting or process exit cancels pending agent work.
- Hidden text: ANSI conceal (including `8:n` forms) and explicit equal foreground/background colors are withheld from snapshots, and an agent cannot submit a cursor line containing withheld text. Uses a pinned vt100 0.15.2 source with a small conceal patch (`vendor/vt100`).
- Connection lifecycle: transport loss is detected while a request waits for control, approval, Co-pilot acceptance or grace, so a terminated agent's delayed ENTER never runs. Requests pipelined before a half-close are still answered when read-only; others return `connection_closing`. After the source shell closes or access is removed, an agent can still switch explicitly to another permitted tab.
- Connection admission: the desktop app asks once before a new agent connection participates (**Allow / Deny**, per live connection, never inherited by display name). A pending connection learns nothing; its first real call waits briefly for the answer. Can be turned off in settings. New errors: `admission_pending`, `admission_denied`.
- Control is a per-tab revocable lease, one per connection: moving to another tab (`switch_tab`, `open_tab`) or requesting control in another session by name releases the lease and cancels that connection's pending work everywhere else. An owner mask without `switch_tab` pins an agent while its source is usable; a lost source never blocks recovery. A Grace execution scheduled in a tab nobody is watching raises an attention request.
- Sharing dialog refreshes live connections, never auto-selects new ones, and cannot apply an empty selection.

한국어: 에이전트 관찰 기준을 창에 표시된 화면에서 공유 세션의 터미널 그리드로 바꿨습니다. 창 포커스, 보이는 탭, 최소화 여부는 더 이상 접근을 막지 않습니다. 참여 권한, 모드, 정책, 승인, 제어권 회수와 취소 규칙은 그대로입니다. 숨김 글자는 스냅샷에서 빠지며, 그런 글자가 있는 줄은 에이전트가 제출할 수 없습니다. 0.7.0과 호환되지 않으므로 앱과 MCP를 함께 재시작해야 합니다.

## 0.7.0 — Preview · 2026-09-18

- Make the owner-rendered viewport the only agent observation source, with current output sequencing, scroll position, concealed-cell handling and optional PNG snapshots. Hidden or stale surfaces pause agent access.
- Separate external origin from sharing. Start/stop sharing the same PTY with selected live agent connections; revoke external input and keep private input out of retrospective history.
- Remove public owner impersonation, raw-output subscriptions, unattended Entrust, and terminal-proxy/headless startup. Keep MCP, agent commands and local profile/log utilities.
- Add a versioned extension registry, declarative themes and opt-in native OpenAI completion proposals using the OS credential store. Acceptance inserts text; execution remains separate.
- Keep shared UI, owner-window enforcement, bilingual settings and the reserved interaction dock. Extend rendering, authentication, authority and cancellation regression coverage.
- Validate native macOS sharing, hidden/masked authentication, Keychain and live-lease focus/minimization guards; distinguish development-app evidence from distribution verification. [macOS results](docs/shared-surface-macos-validation-results.md).

This preview introduces a breaking protocol change. Restart the app and its MCP clients together; live sessions are not migrated. Existing profile/settings files and saved activity remain. Reconnected agents do not inherit explicit selection by display name. See [the product contract](docs/PRD.md), [protocol v2](docs/protocol.md) and [extensions](docs/extensions.md).

한국어: 실제 표시 화면을 관찰 기준으로 통합하고, 같은 셸에서 연결별 공유를 시작·중단할 수 있게 했습니다. 구형 headless·Entrust·공개 소켓의 소유자 경로를 제거하고, 선언형 테마와 OS 키 저장소 기반 자동완성을 추가합니다. 프로토콜이 바뀌므로 앱과 MCP를 함께 재시작해야 합니다. 기존 파일과 저장 기록은 유지하지만 실행 중인 셸을 이전하지는 않습니다.

## 0.6.0 — Preview · 2026-09-17

- Add signed in-app updates with background checks/downloads, preview channels, progress and user-controlled installation/restart. Older versions require one manual install; Debian packages remain system-managed/manual.
- Remove the macOS DMG license agreement while retaining bundled MIT notices and Developer ID notarization.
- Keep timeline activity scoped to its shell and preserve readable markers, 24px click targets and horizontal navigation.
- Unify dock motion, menus and settings surfaces. Add compact agent setup, advanced disclosures, numeric pacing, unsaved-change protection and concise diagnostics.
- Restore human command history through local Bash/Zsh execution hooks, without collecting application input or changing user dotfiles. SSH and editor sessions remain usable; only the outer local command is recorded.
- Join shell start/completion to agent review records by submission ID; show working directory, exit code, duration, and unconfirmed completion. Keep private external sessions excluded and show unavailable integration explicitly.
- Scope native frontend event subscriptions to their owning window, preventing other windows from receiving private tab events.
- Linux: add a default-off D-Bus external automation adapter with explicit caller executable permissions, shared private-session handling, and native-window acceptance coverage.
- Stop reconstructing ordinary human commands from raw keystrokes. Password, paste and editor input no longer create command history or payload-bearing traces; unfinished human input blocks agent appends until completed or interrupted.
- Restrict Unix audit files to owner-only permissions and reject symlink destinations. Add English/Korean notices explaining agent screen access and retained request details.
- Replace recorded, agent-based external automation with private, owner-scoped native sessions. A startup command launches the supplied program directly on the PTY and replaces the allowed local profile's executable and arguments.
- Route external writes through a dedicated input source, without agent control approval, policy review, proposals or Grace. Ordinary AI-agent collaboration keeps its existing rules.
- Exclude private external activity, raw human input and payload-derived titles from Conn recording; block MCP/public IPC discovery and access. No private-to-agent sharing is implemented.
- Keep request status metadata-only with generic errors. Accept and discard the legacy `intent` parameter; revoke external writes on human input, cancellation, disable or profile removal.
- Require one explicit re-enable of previous automation permissions; keep the allowed profile selection. Earlier audit/timeline files and backups are not automatically removed.
- Rename launcher examples generically and update the scripting dictionary and English/Korean guides. Native Apple Event and external-launcher acceptance testing remains required before release.

한국어: 앱 내 서명 업데이트, 동의 화면 없는 macOS 설치, 셸별 타임라인과 최소 클릭 영역, 일관된 모션 및 간결한 설정을 추가했습니다. 설치·재시작은 사용자가 선택합니다.

한국어: 외부 자동화를 비공유 세션과 전용 입력 경로로 교체하는 변경입니다. 시작 프로그램은 기본 셸에 입력하지 않고 직접 실행하며, 에이전트 승인·정책·Grace를 거치지 않습니다. 비공유 활동과 원시 사람 입력은 Conn 기록에 남기지 않고 MCP·공개 IPC 접근을 차단합니다. 이전 허용은 한 번 다시 켜야 합니다. 일반 세션의 원시 사람 입력 기록도 제거했습니다. AI 공유는 아직 구현하지 않았으며, 과거 기록도 자동 삭제하지 않습니다. 실제 Mac 검증은 배포 전 별도로 필요합니다.

## 0.5.1 — Preview · 2026-09-16

- Support `create window with default profile command` for external-application AppleScript launch templates, with real native windows, per-window sessions/output, the existing approval/policy path, and automatic control return after input delivery.
- Compile both session-based and window-launch external automation examples in macOS CI. Native interactive verification remains pending.

한국어: 외부 앱의 새 창 생성 문법을 추가했습니다. 창별 탭·출력을 분리하고 시작 명령은 기존 승인·정책을 거쳐 전달한 뒤 제어권을 반환합니다. 실제 Mac 대화형 검증은 남아 있습니다.

## 0.5.0 — Preview · 2026-09-16

- Prevent mode changes from stranding shell input; restore real Co-pilot interrupts and withdraw entrusted control when the human returns.
- Enforce reviewed-shell approval limits in the core, including CLI requests.
- Expose configured/effective modes to MCP clients and distinguish command approval, proposal acceptance and grace co-signing in the timeline.
- Show connection counts and idle activity separately from local integration configuration.
- Explicitly release integration setup locks even when a concurrently launched shell inherits a file descriptor.
- Add a shared external automation service, macOS AppleScript dictionary, session-scoped input requests, Automation settings, and an example external launcher. Native Mac/external-launcher acceptance testing remains unverified in this preview.
- Correct locale/readline-sensitive PTY fixtures and symlinked temporary-path release tests.
- Limit future macOS builds to Apple Silicon; keep existing Intel release assets available.

한국어: 입력·제어권 관련 버그와 타임라인·연결 진단을 수정했습니다. 외부 앱용 AppleScript 연동과 자동화 설정을 추가했으며 실제 Mac 외부 앱 연동은 이 프리뷰에서 아직 검증하지 못했습니다. 향후 Mac 배포는 Apple Silicon을 대상으로 합니다.

## 0.4.1 — Preview · 2026-09-16

- Add Check for Updates to the app menu, with preview selection, release notes, platform downloads, retry and English/Korean UI.
- Query public GitHub releases only on request; preserve the running shell and open downloads in the system browser. Installation remains manual.

한국어: 앱 메뉴에 업데이트 확인을 추가했습니다. 프리뷰 포함 여부와 변경 사항을 확인하고 운영체제에 맞는 파일을 받을 수 있습니다. 설치는 직접 진행합니다.

## 0.4.0 — Preview · 2026-09-16

- Set up MCP and the bundled collaboration skill from Settings for Codex / local ChatGPT tasks, Claude Code, Cursor, GitHub Copilot in VS Code and Copilot CLI.
- Update or remove managed setups while preserving other settings, comments and user-edited entries.
- Separate saved configuration from live agent connections, with English and Korean guidance.
- Add client adapters, private recovery copies, atomic writes, conflict checks and shared-skill ownership.
- Isolate browser-harness client settings from real user configurations.
- Include exact planned commands in the companion skill’s control-request procedure.

한국어: 설정에서 Codex·Claude Code·Cursor·GitHub Copilot의 MCP와 협업 스킬을 등록·갱신·해제할 수 있습니다. 기존 설정을 보존하고 실제 접속 여부를 따로 표시합니다.

## 0.3.0 — Preview · 2026-09-16

First public preview of Conn, a shared terminal for humans and AI agents.

### Collaboration

- One native terminal session shared through local IPC and MCP.
- Observe, Co-pilot and Autopilot modes, explicit control requests, per-command review, execution grace and human takeover.
- A unified timeline for commands and collaboration, including denied requests, policy reasons and collapsible original request details.
- Local shell, PowerShell, Command Prompt, WSL, SSH and Docker profile configuration.

### Interface

- Shared Svelte/Tauri UI with a browser adapter for testing the native harness.
- English and Korean UI, profiles in Settings, a compact app menu, and a state-aware Conn icon that respects reduced motion.
- Improved approval and grace card wrapping.

### Correctness and distribution

- Correct Windows shell termination reporting and tolerate a concurrent shell exit when closing a tab.
- Binary-first English and Korean onboarding with OS-specific download links and embedded collaboration videos.
- Copy MCP JSON or Codex TOML from Settings using the bundled CLI and current endpoint; no Cargo installation or PATH setup required.
- macOS release jobs use Developer ID signing and notarization for the app, sidecar, standalone CLI and disk image; Windows previews remain unsigned.
- Keep the standard browser test launcher independent from manual recording port overrides.
- Refuse to start a new shell when policy loading fails; preserve the last good rules on reload failure.
- Preserve complete clean input for policy checks and audit even when long commands wrap across terminal rows.
- English and Korean onboarding and contributor guides.
- CI for frontend, Rust and desktop builds; version-checked CLI/installer packaging with checksums and draft-only releases.

### Preview limitations

- Policy is a cooperative guard, not a sandbox. Completion/history edits still have reconstruction limits; see [the trust model](docs/security.md).
- No detach/reattach or automatic updater. Release installers require platform smoke testing. Mac publication requires successful Developer ID signing and notarization checks. Windows previews intentionally ship without certificate signing. See [platform policy](docs/platform-support.md).
