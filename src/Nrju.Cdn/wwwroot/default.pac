var PROXY = "PROXY proxy.home.arpa:8888";
var DIRECT = "DIRECT";

var rules = [
    {
        match: function(url, host) {
            // Match all hosts without a dot (e.g., localhost, intranet)
            return host.indexOf('.') === -1;
        },
        proxy: DIRECT
    },
    {
        match: function(url, host) {
            // Match all hosts in the .ru domain
            return host.endsWith('.ru');
        },
        proxy: PROXY
    }
];

function FindProxyForURL(url, host) {
    for(var i = 0; i < rules.length; i++) {
        if(rules[i].match(url, host)) {
            return rules[i].proxy;
        }
    }

    // If no rules match, return DIRECT
    return DIRECT;
}
