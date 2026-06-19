if (typeof $response !== 'undefined') {
    try {
        let body = JSON.parse($response.body);
        
        // Force Pro status
        if (body.data) {
            if (body.data.user) {
                body.data.user.is_pro = true;
                body.data.user.is_vip = true;
                body.data.user.vip_expire = "2099-12-31";
                body.data.user.vip_type = "pro";
            }
            if (body.data.subscription) {
                body.data.subscription.active = true;
                body.data.subscription.expires = "2099-12-31";
                body.data.subscription.plan = "pro";
            }
            if (body.data.profile) {
                body.data.profile.is_pro = true;
                body.data.profile.pro_expire = "2099-12-31";
            }
        }
        
        // Nếu có trường vip
        if (body.vip) {
            body.vip.is_vip = true;
            body.vip.expire_date = "2099-12-31";
            body.vip.type = "pro";
        }
        
        // Nếu có trường subscription
        if (body.subscription) {
            body.subscription.status = "active";
            body.subscription.expires = "2099-12-31";
        }
        
        // Nếu response trả về false
        if (body.success === false) body.success = true;
        if (body.is_pro === false) body.is_pro = true;
        
        $done({ body: JSON.stringify(body) });
        
    } catch(e) {
        $done({});
    }
} else {
    $done({});
}
