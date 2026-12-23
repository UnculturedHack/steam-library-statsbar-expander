import { definePlugin, routerHook, findModuleByExport, afterPatch, } from 'millennium';
import { log } from './utils';


function initializePlugin(): () => void {
	

	log("Frontend Initialized.");

	return () => {
		// event handler unregisterers
	}
}

export default definePlugin(() => {
	const unregister = initializePlugin();

	return {
		title: 'Launch Options Shortcut',
		icon: <></>,
		onDismount: unregister,
	};
});
