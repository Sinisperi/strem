export const ICE_SERVERS: RTCIceServer[] = [
	{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }
]


export const waitForIce = (peer: RTCPeerConnection, timeoutMs = 3000): Promise<void> => {
	if(peer.iceGatheringState === 'complete') return Promise.resolve();

	return new Promise(resolve => {
		let timer = null;
		const onChange = () => {
			if(peer.iceGatheringState === "complete") done();
		}
		const done = () => {
			window.clearTimeout(timer)
			peer.removeEventListener("icegatheringstatechange", onChange)
			resolve()
		}
		timer = window.setTimeout(done, timeoutMs)
		peer.addEventListener("icegatheringstatechange", onChange)
	})
}


export const createPeer = (): RTCPeerConnection => {
	const pc = new RTCPeerConnection({iceServers: ICE_SERVERS})
	pc.addTransceiver("audio", { direction: "sendrecv"})
	return pc
}
