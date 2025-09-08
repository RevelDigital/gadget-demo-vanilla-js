import { createPlayerClient } from '@reveldigital/client-sdk';

const client = createPlayerClient();

async function updateValues() {
    document.getElementById('deviceTime').textContent = await client.getDeviceTime();
    document.getElementById('deviceTimeZoneName').textContent = await client.getDeviceTimeZoneName();
    document.getElementById('deviceTimeZoneID').textContent = await client.getDeviceTimeZoneID();
    document.getElementById('deviceTimeZoneOffset').textContent = await client.getDeviceTimeZoneOffset();
    document.getElementById('languageCode').textContent = await client.getLanguageCode();
    document.getElementById('deviceKey').textContent = await client.getDeviceKey();
    document.getElementById('revelRoot').textContent = await client.getRevelRoot();
    document.getElementById('sdkVersion').textContent = await client.getSdkVersion();
    document.getElementById('isPreviewMode').textContent = await client.isPreviewMode();
    const device = await client.getDevice();
    document.getElementById('deviceDetails').textContent = device ? JSON.stringify(device, null, 2) : 'N/A';
    document.getElementById('width').textContent = await client.getWidth();
    document.getElementById('height').textContent = await client.getHeight();
    document.getElementById('duration').textContent = await client.getDuration();
    document.getElementById('commandMap').textContent = await client.getCommandMap();
}

document.addEventListener('DOMContentLoaded', () => {
    updateValues();
    document.getElementById('refreshBtn').addEventListener('click', updateValues);
    document.getElementById('sendCommandBtn').addEventListener('click', () => {
        client.sendCommand('TestCommand', 'TestArg');
        alert('sendCommand called!');
    });
    document.getElementById('finishBtn').addEventListener('click', () => {
        client.finish();
        alert('finish called!');
    });
    document.getElementById('trackBtn').addEventListener('click', () => {
        client.track('TestEvent', { foo: 'bar' });
        alert('track called!');
    });
    document.getElementById('timeEventBtn').addEventListener('click', () => {
        client.timeEvent('TestTimedEvent');
        alert('timeEvent called!');
    });
});