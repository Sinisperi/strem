export const getMic = async (): Promise<MediaStream> => {
	try {
		return await navigator.mediaDevices.getUserMedia({
			audio: {
				echoCancellation: false,
				noiseSuppression: false,
				autoGainControl: false
			}
		})
	} catch(e) {
		if(e instanceof DOMException && e.name === "NotAllowedError") throw e;
		return navigator.mediaDevices.getUserMedia({audio: true})
	}
}
