import { log } from "src/logger";

/**
 * Runs an async job one at a time. A request made while the job is running
 * can't rely on that run (it may have already read its inputs), so it causes
 * one more run afterwards. Any number of such requests share that run.
 */
export class CoalescedRunner {
	private state: "idle" | "running" | "rerun_needed" = "idle";
	private active: Promise<void> = Promise.resolve();

	constructor(private job: () => Promise<void>) {}

	/** Run the job. Resolves once a run that started after this call is done. */
	request(): Promise<void> {
		if (this.state === "idle") {
			this.state = "running";
			this.active = this.run_until_current();
		} else {
			this.state = "rerun_needed";
		}
		return this.active;
	}

	/** The job's inputs changed: redo a run in progress. Does nothing if idle. */
	invalidate() {
		if (this.state === "running") this.state = "rerun_needed";
	}

	private async run_until_current(): Promise<void> {
		for (;;) {
			try {
				await this.job();
			} catch (error) {
				if (!this.needs_rerun()) {
					this.state = "idle";
					throw error;
				}
				log.error("CoalescedRunner > run failed, rerunning >", error);
			}

			if (!this.needs_rerun()) {
				this.state = "idle";
				return;
			}
			this.state = "running";
		}
	}

	// A method, so TypeScript doesn't assume `state` is unchanged after `await`.
	private needs_rerun() {
		return this.state === "rerun_needed";
	}
}
