import { useState, useRef } from 'react'
import './App.css'
import {createPeer, waitForIce} from './util/webRTC'

function App() {
	const peerConnectionRef = useRef<RTCPeerConnection>(null)

	const handleCreateRoom = async () => {
		peerConnectionRef.current = createPeer()
		peerConnectionRef.current.onicecandidate = (e) => {
			if(e.candidate) {
				console.log(e.candidate.type, e.candidate.candidate)
			} else {
				console.log("ICE gathering findished")
			}
		}
		const offer = await peerConnectionRef.current.createOffer()
		await peerConnectionRef.current.setLocalDescription(offer)
		await waitForIce(peerConnectionRef.current)
		//console.log(peerConnectionRef.current.localDescription)
		console.log("Local offer", offer)

	}




	return (
		<>
			<button onClick={handleCreateRoom}>CREATE_ROOM</button>
		</>
	)
}

export default App
