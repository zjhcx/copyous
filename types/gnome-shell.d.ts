import type Clutter from 'gi://Clutter';

import type * as BoxPointer from '@girs/gnome-shell/ui/boxpointer';
import type { LayoutManager } from '@girs/gnome-shell/ui/layout';
import type * as Signals from '@girs/gnome-shell/misc/signals';

export interface PopupMenuCloseParams {
	animate?: boolean;
	fadeOnly?: boolean;
}

export interface PopupMenuOpenParams extends PopupMenuCloseParams {
	triggerEvent?: Clutter.Event;
}

declare module '@girs/gnome-shell/ui/layout' {
	interface LayoutManager {
		emit(signal: 'system-modal-opened'): void;
	}
}

declare module '@girs/gnome-shell/ui/popupMenu' {
	interface PopupMenuBase<S extends Signals.SignalMap<S> = PopupMenuBase.SignalMap> {
		open(params?: BoxPointer.PopupAnimation | PopupMenuOpenParams): void;
		close(params?: BoxPointer.PopupAnimation | PopupMenuCloseParams): void;
	}

	interface PopupMenu<S extends Signals.SignalMap<S> = PopupMenu.SignalMap> {
		open(params?: BoxPointer.PopupAnimation | PopupMenuOpenParams): void;
		close(params?: BoxPointer.PopupAnimation | PopupMenuCloseParams): void;
	}
}

export type { LayoutManager };
