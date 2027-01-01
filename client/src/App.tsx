import { useState, useRef, type TextareaHTMLAttributes } from 'react'
import './App.css'
import {createPeer, waitForIce} from './util/webRTC'

function App() {
	const peerConnectionRef = useRef<RTCPeerConnection>(null)
	const [localText, setLocalText] = useState<RTCSessionDescriptionInit | null>(null)
	const [remoteText, setRemoteText] = useState<RTCSessionDescriptionInit | null>(null)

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
		console.log("DESCRIPTION", peerConnectionRef.current.localDescription)
		console.log("Local offer", offer)
		setLocalText(peerConnectionRef.current.localDescription)
	}


	const handleAcceptOffer = async () => {
		
		peerConnectionRef.current = createPeer()
		peerConnectionRef.current.setRemoteDescription(remoteText)
		peerConnectionRef.current.onicecandidate = (e) => {
			if(e.candidate) {
				console.log(e.candidate)
			}
		}

		const answer = await peerConnectionRef.current.createAnswer()
		await peerConnectionRef.current.setLocalDescription(answer)
		setLocalText(answer)
		console.log(answer)
	}


	const handlePasteOffer = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
		const offer = e.clipboardData.getData("text")
		setRemoteText(JSON.parse(offer))
	}


	const handleFinishConnection = async () => {
		if(!remoteText) {
			console.log("PASTE THE ANSWER FIRST")
			return
		}
		const pc = peerConnectionRef.current
		console.log(remoteText, pc.remoteDescription)
		await pc.setRemoteDescription(remoteText)
		pc.onconnectionstatechange = () => {
			if(pc.connectionState === "connected"){
				console.log("CONNECTED")
			} else if(pc.connectionState === "disconnected" || pc.connectionState === "failed") {
				console.log("SOMETHING WENT WRONG")
			}
		}
	}



	return (
		<div className="flex flex-col">
			<button onClick={handleCreateRoom}>CREATE_ROOM</button>
			<label className="flex flex-col">
				Offer String
				<textarea className="border" rows={10} value={localText ? JSON.stringify(localText) : ""} readOnly placeholder="Your offer"/>
			</label>
			<label className="flex flex-col mt-3">
				Answer
				<textarea onPaste={handlePasteOffer} className="border" rows={10} placeholder="Paste offer"/>
			</label>
			<button onClick={handleAcceptOffer}>Generate Answer</button>
			<button className="flex mr-auto bg-red-600 p-2 text-white" onClick={handleFinishConnection}>CONNECT</button>
		</div>
	)
}

export default App
