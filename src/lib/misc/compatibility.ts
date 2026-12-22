import St from 'gi://St';

import * as Config from 'resource:///org/gnome/shell/misc/config.js';
import * as BoxPointer from 'resource:///org/gnome/shell/ui/boxpointer.js';
import type * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';

export const VERSION: number = Number(Config.PACKAGE_VERSION.split('.')[0]);

// St.ButtonMask < GNOME 51 used ONE / TWO / THREE
type LegacyStButtonMask = {
	ONE: St.ButtonMask;
	TWO: St.ButtonMask;
	THREE: St.ButtonMask;
};

export const ButtonMask = {
	PRIMARY: 'PRIMARY' in St.ButtonMask ? St.ButtonMask.PRIMARY : (St.ButtonMask as unknown as LegacyStButtonMask).ONE,
	MIDDLE: 'MIDDLE' in St.ButtonMask ? St.ButtonMask.MIDDLE : (St.ButtonMask as unknown as LegacyStButtonMask).TWO,
	SECONDARY:
		'SECONDARY' in St.ButtonMask ? St.ButtonMask.SECONDARY : (St.ButtonMask as unknown as LegacyStButtonMask).THREE,
};

// St.ReducedMotion >= GNOME 51
export function shouldReduceMotion(): boolean {
	if (!('ReducedMotion' in St)) return false;

	const settings = St.Settings.get() as St.Settings & {
		reduced_motion?: St.ReducedMotion;
		reducedMotion?: St.ReducedMotion;
	};
	const reducedMotion = settings.reduced_motion ?? settings.reducedMotion;
	return reducedMotion === St.ReducedMotion.REDUCE;
}

// PopupMenu.open() / close() switched from PopupAnimation bitmask to a params object in GNOME 51
function toPopupMenuParams(animation: BoxPointer.PopupAnimation): { animate: boolean; fadeOnly: boolean } {
	if (animation === BoxPointer.PopupAnimation.NONE) {
		return { animate: false, fadeOnly: false };
	}

	const fadeOnly =
		(animation & BoxPointer.PopupAnimation.FADE) !== 0 && (animation & BoxPointer.PopupAnimation.SLIDE) === 0;
	return { animate: true, fadeOnly };
}

export function openPopupMenu(
	menu: Pick<PopupMenu.PopupMenu, 'open'>,
	animation: BoxPointer.PopupAnimation = BoxPointer.PopupAnimation.FULL,
): void {
	if (VERSION >= 51) {
		menu.open(toPopupMenuParams(animation));
	} else {
		menu.open(animation);
	}
}

export function closePopupMenu(
	menu: Pick<PopupMenu.PopupMenu, 'close'>,
	animation: BoxPointer.PopupAnimation = BoxPointer.PopupAnimation.FULL,
): void {
	if (VERSION >= 51) {
		menu.close(toPopupMenuParams(animation));
	} else {
		menu.close(animation);
	}
}
