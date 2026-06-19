if (typeof $request !== 'undefined') {
    let headers = $request.headers || {};
    
    delete headers['x-client-version'];
    delete headers['x-platform'];
    delete headers['x-device-id'];
    delete headers['x-app-version'];
    delete headers['x-installation-id'];
    delete headers['x-advertising-id'];
    delete headers['x-idfa'];
    delete headers['x-fingerprint'];
    delete headers['x-request-id'];
    delete headers['x-session-id'];
    
    headers['Accept'] = 'application/json';
    headers['Accept-Language'] = 'en-US,en;q=0.9';
    headers['User-Agent'] = 'CapCut/12.0.0 (iPhone; iOS 26.3; Scale/3.00)';
    
    $done({ headers: headers });
} else {
    $done({});
}
