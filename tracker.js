var chuknuStrURL = window.location.href;
var _sokClient = "";
var _osGooglePixelId = "";
var _osFacebookPixelId = "";
var _osGoogleConversionId = "";
var _osFacebookPageViewFlag = "";
var _osFacebookViewContentFlag = "";
var _osFacebookAdd2cartFlag = "";
var _osFacebookInitiateCheckoutFlag = "";
var _osFacebookViewCategoryFlag = "";
var _osFacebookPurchaseFlag = "";
var _sokCommaSeperatedClients = "";

var sokrati = {
    init: function () {
        sokrati.randomGen = 72008010;
        protocol = ("https:" == document.location.protocol) ? "https:" : "http:";
        sokrati.url = protocol + "//t.o-s.io/";
        sokrati.base = "res=" + screen.width + "x" + screen.height + "&lang=" + (navigator.language || navigator.browserLanguage).substr(0, 2);
        sokrati.base += "&client_id=" + _sokClient;
        sokrati.delay = 500;
        if (typeof _sokDelay != 'undefined') sokrati.delay = _sokDelay
    },
    _beacon: function (control, x, sokParams) {
        if (x) {
            var paramStr = "";
            for (var key in sokParams) {
                // condition to not append client_id twice
                if (key !== "client_id") {
                    paramStr = paramStr + "&" + encodeURIComponent(key) + "=" + encodeURIComponent(sokParams[key])
                }
            }
            var img = new Image(1, 1);

            // this is to accomodate multiple clientId being passed from single website 
            var clientIdToUse = sokParams.client_id || _sokClient;
            var clientIdBaseString = sokrati.base;
            updatedClientId = "client_id=" + clientIdToUse;
            var clientIdBaseStringLength = clientIdBaseString.split("&");
            clientIdBaseStringupdate = clientIdBaseStringLength[clientIdBaseStringLength.length-1];
            clientIdBaseString = clientIdBaseString.replace(clientIdBaseStringupdate,updatedClientId)

            img.src = sokrati.url + control + clientIdBaseString + x + "&_ur=" + Math.round(Math.random() * sokrati.randomGen) + "&_ref=" + escape(document.referrer) + paramStr;

            img.onload = function () {

                return
            }
            if (("undefined" == typeof (sokParams.error) || sokParams.error == "" || sokParams.error == null) && sokParams.lead_step) {
                sokrati._vendorPixels(sokParams, control);
            }

            if("undefined" !== typeof (_sokCommaSeperatedClients) && _sokCommaSeperatedClients){
                var _sokClientsArray =  _sokCommaSeperatedClients.split(",");
                var updatedImSrc = img.src;
                var previousClientIdHolder = "&client_id=" + clientIdToUse;
                for(var id = 0; id < _sokClientsArray.length; id++){
                    var updatedClientId = "&client_id=" + _sokClientsArray[id];
                    updatedImSrc = updatedImSrc.replace(previousClientIdHolder, updatedClientId);
                    var myImg = new Image(1, 1);
                    myImg.src = updatedImSrc;
                    previousClientIdHolder = updatedClientId;
                    myImg.onload = function(){

                        return;
                    }

                }
            }
        }
    },
    _callRespectiveVendorPixel: function(sokParam, vendorPixelId, vendorCallBackFunction){
        var vendorPixelIdArray = vendorPixelId.split(",");
        for(var vendorPixelId = 0; vendorPixelId < vendorPixelIdArray.length; vendorPixelId++){
            vendorCallBackFunction(sokParam, vendorPixelIdArray[vendorPixelId]);
        }

    },
    _vendorPixels: function (sokParams, pixelType) {
        var custFromAd = _sokChuknu.getValueFromLocalStorage('cust_from_ad');
        var pixelFired = _sokChuknu.getValueFromLocalStorage('pixel_fired');
        if (sokParams.lead_step == "viewproduct" && pixelType == "site?") {

            if ("undefined" !== typeof (_osGooglePixelId) && _osGooglePixelId) {
                this._callRespectiveVendorPixel(sokParams, _osGooglePixelId, _sokChuknu._osGoogleRemarketingViewProduct);
            }

            if (("undefined" !== typeof (_osFacebookPixelId) && _osFacebookPixelId) &&
                ("undefined" === typeof (_osFacebookViewContentFlag) ||
                    ("undefined" !== typeof (_osFacebookViewContentFlag) && _osFacebookViewContentFlag !== "false"))) {
                this._callRespectiveVendorPixel(sokParams, _osFacebookPixelId, _sokChuknu._osFacebookViewProduct);
            }
        }

        if (sokParams.lead_step == "funnel_add2cart" && pixelType == "lead?") {

            if (("undefined" !== typeof (_osFacebookPixelId) && _osFacebookPixelId) &&
                ("undefined" === typeof (_osFacebookAdd2cartFlag) ||
                    ("undefined" !== typeof (_osFacebookAdd2cartFlag) && _osFacebookAdd2cartFlag !== "false"))) {
                this._callRespectiveVendorPixel(sokParams, _osFacebookPixelId, _sokChuknu._osFacebookAdd2Cart);
            }

            if ("undefined" !== typeof (_osGooglePixelId) && _osGooglePixelId) {
                this._callRespectiveVendorPixel(sokParams, _osGooglePixelId, _sokChuknu._osGoogleRemarketingAddToWishlist);
            }


        }

        if ((sokParams.lead_step == "funnel_checkout") || (sokParams.lead_step == "funnel_salestart") && pixelType == "lead?") {
            if (("undefined" !== typeof (_osFacebookPixelId) && _osFacebookPixelId) &&
                ("undefined" === typeof (_osFacebookInitiateCheckoutFlag) ||
                    ("undefined" !== typeof (_osFacebookInitiateCheckoutFlag) && _osFacebookInitiateCheckoutFlag !== "false"))) {
                this._callRespectiveVendorPixel(sokParams, _osFacebookPixelId, _sokChuknu._osFacebookInitateCheckout);
            }
        }
        if ((sokParams.lead_step == "funnel_revieworder") && (pixelType == "lead?"))
        {
            if ("undefined" !== typeof (_osGooglePixelId) && _osGooglePixelId) {
                this._callRespectiveVendorPixel(sokParams, _osGooglePixelId, _sokChuknu._osGoogleRemarketingViewCart);
            }
        }
        if (sokParams.lead_step == "funnel_salecomplete" && pixelType == "lead?") {
            if ("undefined" !== typeof (_osGooglePixelId) && _osGooglePixelId) {
                this._callRespectiveVendorPixel(sokParams, _osGooglePixelId, _sokChuknu._osGoogleRemarketingSalecomplete);
            }
            if ("undefined" !== typeof (_osGoogleConversionId) && _osGoogleConversionId) {
                this._callRespectiveVendorPixel(sokParams, _osGoogleConversionId, _sokChuknu._osGoogleConversionTag);
            }

            if (("undefined" !== typeof (_osFacebookPixelId) && _osFacebookPixelId) &&
                ("undefined" === typeof (_osFacebookPurchaseFlag) ||
                    ("undefined" !== typeof (_osFacebookPurchaseFlag) && _osFacebookPurchaseFlag !== "false"))) {
                this._callRespectiveVendorPixel(sokParams, _osFacebookPixelId, _sokChuknu._osFacebookPurchase);
            }
        }
        if (sokParams.lead_step == "viewcategory" && pixelType == "site?") {
            if("undefined" !== typeof (_osGooglePixelId) && _osGooglePixelId){
                this._callRespectiveVendorPixel(sokParams, _osGooglePixelId, _sokChuknu._osGoogleRemarketingAllPagesViewCategory);
            }

            if (("undefined" !== typeof (_osFacebookPixelId) && _osFacebookPixelId) &&
                ("undefined" === typeof (_osFacebookViewCategoryFlag) ||
                    ("undefined" !== typeof (_osFacebookViewCategoryFlag) && _osFacebookViewCategoryFlag !== "false"))) {
                this._callRespectiveVendorPixel(sokParams, _osFacebookPixelId, _sokChuknu._osFacebookViewCategory);
            }
        }
        if (custFromAd) {
            if(pixelFired !== 'true') {
                if(sokParams.lead_step == "form_fill" && pixelType == "lead?") {
                    if("undefined" !== typeof (_osGooglePixelId) && _osGooglePixelId){
                        this._callRespectiveVendorPixel(sokParams, _osGooglePixelId, _sokChuknu._osGoogleRemarketingLeadForm);
                    }
                    if ("undefined" !== typeof (_osGoogleConversionId) && _osGoogleConversionId) {
                        this._callRespectiveVendorPixel(sokParams, _osGoogleConversionId, _sokChuknu._osGoogleConversionTagForLeadForm);
                    }
                }
                // Set flag in local storage
                _sokChuknu.setValueToLocalStorage({'pixel_fired': 'true'});
                var expiry = setLocalExpiry(7);
                _sokChuknu.setValueToLocalStorage({'pixel_fired_expiry': expiry});
                // Set a timeout to remove cust_from_ad after 7 days
                setTimeout(function() {
                    // For removal, we'd need to clear the entire storage or modify the implementation
                    // For now, keeping the values and letting them expire naturally
                    _sokChuknu.setValueToLocalStorage({'pixel_fired': null, 'pixel_fired_expiry': null});
                }, expiry - Date.now());
            }

        } else if(sokParams.lead_step == "form_fill" && pixelType == "lead?"){
            if("undefined" !== typeof (_osGooglePixelId) && _osGooglePixelId){
                this._callRespectiveVendorPixel(sokParams, _osGooglePixelId, _sokChuknu._osGoogleRemarketingLeadForm);
            }
            if ("undefined" !== typeof (_osGoogleConversionId) && _osGoogleConversionId) {
                this._callRespectiveVendorPixel(sokParams, _osGoogleConversionId, _sokChuknu._osGoogleConversionTagForLeadForm);
            }
        }

    },
    _paramsToObject: function (entries) {
        var result = {}
        for (var [key, value] of entries) {
          result[key] = value;
        }
        return result;
    },
    _osGetUrlParamObject: function ( ) {
        var localStorageParams = _sokChuknu.getValueFromLocalStorage();
        if (localStorageParams && typeof localStorageParams === 'object' && Object.keys(localStorageParams).length > 0) {
            return localStorageParams;
        }
        try {
            return sokrati._paramsToObject(new URLSearchParams(window.location.search));
        } catch (err) {
            return {};
        }
    },
    beacon: function (pg, id) {
        sokrati._beacon("site?", "&product_category=" + pg + "&item_identifier=" + id, {})
    },
    beaconParams: function (pg, id, params) {
        var urlParams = sokrati._osGetUrlParamObject();
        var paramsToSend = Object.assign({}, urlParams, params);

        sokrati._beacon("site?", "&product_category=" + pg + "&item_identifier=" + id, paramsToSend);
    },
    track: function (pg, id) {
        sokrati._beacon("lead?", "&product_category=" + pg + "&item_identifier=" + id, _sokParams);
        _sokParams = {}
    },
    trackParams: function (pg, id, params) {
        var urlParams = sokrati._osGetUrlParamObject();
        var paramsToSend = Object.assign({}, urlParams, params);

        sokrati._beacon("lead?", "&product_category=" + pg + "&item_identifier=" + id, paramsToSend)
    },
};

var _sokParams = {};

sokrati.init()

var _osChuknu = _sokChuknu = {

    _documentReady: function (fn) {
        if (document.readyState != 'loading') {
            fn();
        } else if (document.addEventListener) {
            document.addEventListener('DOMContentLoaded', fn);
        } else {
            document.attachEvent && document.attachEvent('onreadystatechange', function () {
                if (document.readyState != 'loading')
                    fn();
            });
        }
    },

    _chkForNull: function (value) {
        return value === undefined || value === null ? "" : typeof value == "string" ? value.trim() : value;
    },
    _sokEvaluatePath: function (jsPath) {
        if (!jsPath) {
            return "";
        }
        var stringSplit = jsPath.split('|');
        var derivedValue = this._sokProcessElement(stringSplit, 0, window);
        return derivedValue;
    },
    _sokProcessElement: function (stringSplit, index, currentElement) {
        var _toClass = {}.toString;
        if (!currentElement) {
            return "";
        }
        //necessary condition to make sure only leaf node which
        //has satisfied all condition till now is part of evaluation
        if (typeof currentElement == "string" ||
            typeof currentElement == "number") {
            if (index == stringSplit.length) {
                return currentElement;
            } else {
                return "";
            }
        }
        if ((_toClass.call(currentElement) == "[object Object]" ||
            _toClass.call(currentElement) == "[object Window]" ||
            _toClass.call(currentElement) == "[object global]") &&
            stringSplit.length > index) {
            var key = stringSplit[index];
            var nextElement = currentElement[key];
            return this._sokProcessElement(stringSplit, index + 1, nextElement);
        } else if (_toClass.call(currentElement) == "[object Array]") {
            var overallValue = "";
            var tempValue = "";
            for (var i = 0; i < currentElement.length; i++) {
                tempValue = "";
                var tmpElement = currentElement[i];
                tempValue = this._sokProcessElement(stringSplit, index, tmpElement);
                if (typeof tempValue == "string") {
                    tempValue = tempValue.trim();
                }
                if ((typeof tempValue == "string" ||
                    typeof tempValue == "number")) {
                    if (tempValue &&
                        (typeof tempValue == "string" ||
                            typeof tempValue == "number")) {
                        if (overallValue == "") {
                            overallValue = tempValue;
                        } else {
                            overallValue = overallValue +
                                "|" +
                                tempValue;
                        }
                    }
                } else {
                    return "";
                }

            }
            return overallValue;
        } else {
            return "";
        }
    },
    _convertSokratiToGoogleRemarketingMultiValue: function (param, value) {
        var _sokRemarketingValue = "";
        var _sokRemarketingValue = value.replace(/\|/g, ',');
        return _sokRemarketingValue;
    },

    _convertSokratiToFacebookMultiValue: function (param, value) {
        var _sokFbValue = "";
        var _sokValueArray = value.split('|');
        if (param == "sku_id") {
            if (_sokValueArray.length > 1) {
                _sokFbValue = "[";
                for (var i = 0; i < _sokValueArray.length - 1; i++) {
                    _sokFbValue = _sokFbValue + "'" + _sokValueArray[i] + "'" + ",";
                }
                _sokFbValue = _sokFbValue + "'" + _sokValueArray[_sokValueArray.length - 1] + "'";
                _sokFbValue = _sokFbValue + "]";
            } else {
                _sokFbValue = "['" + _sokValueArray[0] + "']";
            }
        } else {
            _sokFbValue = value.replace(/\|/g, ',');
        }
        return _sokFbValue;
    },

    _osGoogleGtag: function () {
        window.dataLayer = window.dataLayer || [];
        dataLayer.push(arguments);
    },
    _osGoogleGlobalSiteTag: function (sokParam, googlePixelID) {
        var doc = document,
            script = doc.createElement("script"),

            track = function () {
                try {
                    _osChuknu._osGoogleGtag('js', new Date());
                    _osChuknu._osGoogleGtag('config', googlePixelID);
                } catch (err) {
                    sokrati_err = {
                        "error": err,
                        "lead_step": "_googleGlobalSiteTag"
                    };
                    sokrati && sokrati.beaconParams("", "", sokrati_err);
                }
            },
            firstScriptTag = doc.getElementsByTagName("script")[0];
        script.type = "text/javascript";
        script.async = true;
        if (script.onload === null) {
            script.onload = track;
        } else {
            if (script.readyState !== undefined) {
                script.onreadystatechange = function () {
                    if (this.readyState === "loaded") {
                        track();
                    }
                }
            }
        }
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + googlePixelID;
        firstScriptTag.parentNode.insertBefore(script, firstScriptTag);
    },
    _osGetCleanedObj: function (obj){
        var requiredObj = obj;
        try{
            var objKeys = Object.keys(requiredObj);
            for (var i = 0; i < objKeys.length; i++) {
                if (requiredObj[objKeys[i]] === "" || requiredObj[objKeys[i]] == undefined) {
                    delete obj[objKeys[i]];
                }
            }
            return requiredObj;
        }catch (err) {
            sokrati_err = {
                "error": " _osGetCleanedObj: " + err,
                "lead_step": "viewcategory"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
        return requiredObj;
    },

    _osGoogleConversionTag: function (_sokObject, conversionLabel) {
        var overall_error = "";
        if (_sokObject.currency) {
            _sokObject.currency = _sokObject.currency.split("|")[0];
        }
        try {
            _osChuknu._osGoogleGtag('event', 'conversion', {
                'send_to': conversionLabel,
                'value': parseFloat(_sokObject.sales),
                'currency': _sokObject.currency,
                'transaction_id': _sokObject.item_identifier
            });
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }
        if (overall_error != "") {
            sokrati_err = {
                "error": " _googleConversionTag: " + overall_error,
                "lead_step": "funnel_salecomplete"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osGoogleConversionTagForLeadForm: function (_sokObject, conversionLabel) {
        var overall_error = "";
        try {
            var leadForGoogleConversionObject = Object.assign({'send_to': conversionLabel}, {..._sokObject})
            _osChuknu._osGoogleGtag('event', 'conversion', leadForGoogleConversionObject);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }
        if (overall_error != "") {
            sokrati_err = {
                "error": " _googleConversionTag: " + overall_error,
                "lead_step": "funnel_salecomplete"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },
    _osGoogleRemarketingSalecomplete: function (_sokObject, googlePixelId) {
        var overall_error = "";
        if (_sokObject.currency) {
            _sokObject.currency = _sokObject.currency.split("|")[0];
        }
        try {
            var eimg = document.getElementsByTagName("body")[0];
            var eimgtag = document.createElement("img");
            eimgtag.src = "//googleads.g.doubleclick.net/pagead/viewthroughconversion/" + googlePixelId + "/?value=0&guid=ON&script=0&data=ecomm_pagetype%3Dpurchase" + "%3Becomm_totalvalue%3D" + _sokObject.sales + "%3Becomm_currency%3D" + _sokObject.currency;
            eimg.appendChild(eimgtag);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _googleRemarketingSalecomplete: " + overall_error,
                "lead_step": "funnel_salecomplete"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osGoogleRemarketingViewProduct: function (_sokObject, googlePixelId) {
        var overall_error = "";
        if (_sokObject.currency) {
            _sokObject.currency = _sokObject.currency.split("|")[0];
        }
        try {
            var eimg = document.getElementsByTagName("body")[0];
            var eimgtag = document.createElement("img");
            eimgtag.src = "//googleads.g.doubleclick.net/pagead/viewthroughconversion/" + googlePixelId + "/?value=0&guid=ON&script=0&data=ecomm_pagetype%3Dproduct" + "%3Becomm_totalvalue%3D" + _sokObject.product_prices + "%3Becomm_prodid%3D" + _sokObject.sku_id;
            eimg.appendChild(eimgtag);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _googleRemarketingViewProduct: " + overall_error,
                "lead_step": "viewproduct"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },
    _osGoogleRemarketingAddToWishlist: function (_sokObject, googlePixelId) {
        var overall_error = "";
        if (_sokObject.currency) {
            _sokObject.currency = _sokObject.currency.split("|")[0];
        }
        if (_sokObject.hasOwnProperty('addtowishlist')) {
            try {
                var eimg = document.getElementsByTagName("body")[0];
                var eimgtag = document.createElement("img");
                eimgtag.src = "//googleads.g.doubleclick.net/pagead/viewthroughconversion/" + googlePixelId + "/?value=0&guid=ON&script=0&data=ecomm_pagetype%3Daddtowishlist" + "%3Becomm_totalvalue%3D" + _sokObject.product_prices + "%3Becomm_prodid%3D" + _sokObject.sku_id;
                eimg.appendChild(eimgtag);
            } catch (err) {
                overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
            }
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _googleRemarketingViewProduct: " + overall_error,
                "lead_step": "viewproduct"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osGoogleRemarketingViewCart: function (_sokObject, googlePixelId) {
        var overall_error = "";
        if (_sokObject.currency) {
            _sokObject.currency = _sokObject.currency.split("|")[0];
        }
        try {
            if (_sokObject.sku_id)
                var sku_id = _osChuknu._chkForNull(_osChuknu._convertSokratiToGoogleRemarketingMultiValue("sku_id", _sokObject.sku_id));
            else
                var sku_id = "";
            var eimg = document.getElementsByTagName("body")[0];
            var eimgtag = document.createElement("img");
            eimgtag.src = "//googleads.g.doubleclick.net/pagead/viewthroughconversion/" + googlePixelId + "/?value=0&guid=ON&script=0&data=ecomm_pagetype%3Dcart" + "%3Becomm_totalvalue%3D" + _sokObject.cart_amount + "%3Becomm_prodid%3D" + sku_id;
            eimg.appendChild(eimgtag);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _googleRemarketingViewCart: " + overall_error,
                "lead_step": "funnel_viewcart"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osGoogleRemarketingViewCategory: function (category, googlePixelId) {
        var overall_error = "";
        var pageType = "category";
        if (category == "" || category == null || category == "/"){
            category = "homepage";
            pageType = category;
        }

        try {
            category = category.replace(/\//g, '-');
            var eimg = document.getElementsByTagName("body")[0];
            var eimgtag = document.createElement("img");
            eimgtag.src = "//googleads.g.doubleclick.net/pagead/viewthroughconversion/" + googlePixelId + "/?value=0&guid=ON&script=0&data=ecomm_pagetype%3D"+ pageType + "%3Becomm_category%3D" + category;
            eimg.appendChild(eimgtag);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _googleRemarketingViewCategory: " + overall_error,
                "lead_step": "viewproduct"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osFireVendorPixel: function(imgSrc){
        var  overall_error = "";
        try{
            var  eimg = document.getElementsByTagName("body")[0];
            var  eimgtag = document.createElement("img");
            eimgtag.src = imgSrc;
            eimg.appendChild(eimgtag);
        } catch(err){
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }
        if (overall_error != "") {
            sokrati_err = {
                "error": " firevendorPixel: " + overall_error,
                "lead_step": "firepixel"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osGoogleRemarketingAllPagesViewCategory: function (_sokObject, googlePixelId) {
        var  overall_error = "";
        var  pageType = "category";
        try {
            _sokObject = _sokChuknu._osGetCleanedObj(_sokObject);
            var  ecomm_category = Object.values(_sokObject)[0];
            var  imgSrc = "//googleads.g.doubleclick.net/pagead/viewthroughconversion/" + googlePixelId + "/?value=0&guid=ON&script=0&data=ecomm_pagetype%3D"+ pageType + "%3Becomm_category%3D" + encodeURIComponent(ecomm_category);

            for (var key in _sokObject) {
                imgSrc = imgSrc + "%3B".concat(encodeURIComponent(key), "%3D") + encodeURIComponent(_sokObject[key]);
            }

            _sokChuknu._osFireVendorPixel(imgSrc);

        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _googleRemarketingViewAllPagesCategory: " + overall_error,
                "lead_step": "viewcategory"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },
    _osGoogleRemarketingLeadForm: function (_sokObject, googlePixelId) {
        var  overall_error = "";
        var  pageType = "form_fill";
        try {
            _sokObject = _sokChuknu._osGetCleanedObj(_sokObject);
            var  imgSrc = "//googleads.g.doubleclick.net/pagead/viewthroughconversion/" + googlePixelId + "/?value=0&guid=ON&script=0&data=ecomm_pagetype%3D"+ pageType;

            for (var key in _sokObject) {
                imgSrc = imgSrc + "%3B".concat(encodeURIComponent(key), "%3D") + encodeURIComponent(_sokObject[key]);
            }

            _sokChuknu._osFireVendorPixel(imgSrc);

        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _osGoogleRemarketingLeadForm: " + overall_error,
                "lead_step": "form_fill"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osFacebookPageView: function (sokParam,facebookPixelId) {
        var overall_error = "";
        try {
            var eimg = document.getElementsByTagName("body")[0];
            var eimgtag = document.createElement("img");
            eimgtag.src = "https://www.facebook.com/tr?id=" + facebookPixelId + "&ev=PageView&noscript=1" + "&cd[source]=" + "OS";
            eimg.appendChild(eimgtag);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _facebookPageView: " + overall_error,
                "lead_step": "viewproduct"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osFacebookViewProduct: function (_sokObject, facebookPixelId) {
        var overall_error = "";
        if (_sokObject.currency) {
            _sokObject.currency = _sokObject.currency.split("|")[0];
        }
        try {
            var eimg = document.getElementsByTagName("body")[0];
            var eimgtag = document.createElement("img");
            eimgtag.src = "https://www.facebook.com/tr?id=" + facebookPixelId + "&ev=ViewContent&cd[content_type]=product&noscript=1" + "&cd[content_ids]=['" + encodeURIComponent(_sokObject.sku_id) + "']&cd[content_name]=" + encodeURIComponent(_sokObject.product_names) + "&cd[value]=" + encodeURIComponent(_sokObject.product_prices) + "&cd[currency]=" + encodeURIComponent(_sokObject.currency) + "&cd[content_category]=" + encodeURIComponent(_sokObject.product_category) + "&cd[source]=" + "OS";
            eimg.appendChild(eimgtag);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _facebookViewProduct: " + overall_error,
                "lead_step": "viewproduct"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osFacebookViewCategory: function (_sokObject, facebookPixelId) {
        var  overall_error = "";

        try {
            _sokObject = _sokChuknu._osGetCleanedObj(_sokObject);
            var  content_category = Object.values(_sokObject)[0];
            var  imgSrc = "https://www.facebook.com/tr?id=" + facebookPixelId + "&ev=ViewCategory&cd[content_type]=product&noscript=1&cd[source]=OS&cd[content_category]=" + encodeURIComponent(content_category);
            for (var key in _sokObject) {
                imgSrc = imgSrc + "&cd[".concat(key, "]=") + encodeURIComponent(_sokObject[key]);
            }
            _sokChuknu._osFireVendorPixel(imgSrc);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _facebookViewCategory: " + overall_error,
                "lead_step": "viewcategory"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osFacebookAdd2Cart: function (_sokObject, facebookPixelId) {
        var overall_error = "";
        if (_sokObject.currency) {
            _sokObject.currency = _sokObject.currency.split("|")[0];
        }
        try {
            var eimg = document.getElementsByTagName("body")[0];
            var eimgtag = document.createElement("img");
            eimgtag.src = "https://www.facebook.com/tr?id=" + facebookPixelId + "&ev=AddToCart&cd[content_type]=product&noscript=1" + "&cd[content_ids]=['" + encodeURIComponent(_sokObject.sku_id) + "']&cd[content_name]=" + encodeURIComponent(_sokObject.product_names) + "&cd[value]=" + encodeURIComponent(_sokObject.product_prices) + "&cd[currency]=" + encodeURIComponent(_sokObject.currency) + "&cd[content_category]=" + encodeURIComponent(_sokObject.product_category) + "&cd[source]=" + "OS";
            eimg.appendChild(eimgtag);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (_sokObject.hasOwnProperty('addtowishlist')) {
            try {
                var eimg = document.getElementsByTagName("body")[0];
                var eimgtag = document.createElement("img");
                eimgtag.src = "https://www.facebook.com/tr?id=" + facebookPixelId + "&ev=AddToWishlist&cd[content_type]=product&noscript=1" + "&cd[content_ids]=['" + encodeURIComponent(_sokObject.sku_id) + "']&cd[content_name]=" + encodeURIComponent(_sokObject.product_names) + "&cd[value]=" + encodeURIComponent(_sokObject.product_prices) + "&cd[currency]=" + encodeURIComponent(_sokObject.currency) + "&cd[source]=" + "OS";
                eimg.appendChild(eimgtag);
            } catch (err) {
                overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
            }
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _facebookAdd2Cart: " + overall_error,
                "lead_step": "funnel_add2cart"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osFacebookInitateCheckout: function (_sokObject, facebookPixelId) {
        var overall_error = "";
        if (_sokObject.currency) {
            _sokObject.currency = _sokObject.currency.split("|")[0];
        }
        try {
            var eimg = document.getElementsByTagName("body")[0];
            var eimgtag = document.createElement("img");
            eimgtag.src = "https://www.facebook.com/tr?id=" + facebookPixelId + "&ev=InitiateCheckout&cd[content_type]=product&noscript=1" + "&cd[value]=" + encodeURIComponent(_sokObject.sales) + "&cd[currency]=" + encodeURIComponent(_sokObject.currency) + "&cd[source]=" + "OS";
            eimg.appendChild(eimgtag);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _facebookInitateCheckout: " + overall_error,
                "lead_step": "funnel_salestart"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },

    _osFacebookPurchase: function (_sokObject, facebookPixelId) {
        var overall_error = "";
        if (_sokObject.currency) {
            _sokObject.currency = _sokObject.currency.split("|")[0];
        }
        try {
            if (_sokObject.sku_id)
                var sku_id = _osChuknu._chkForNull(_osChuknu._convertSokratiToFacebookMultiValue("sku_id", _sokObject.sku_id));
            else
                var sku_id = "";

            var eimg = document.getElementsByTagName("body")[0];
            var eimgtag = document.createElement("img");
            eimgtag.src = "https://www.facebook.com/tr?id=" + facebookPixelId + "&ev=Purchase&cd[content_type]=product&noscript=1" + "&cd[value]=" + encodeURIComponent(_sokObject.sales) + "&cd[currency]=" + encodeURIComponent(_sokObject.currency) + "&cd[content_ids]=" + encodeURIComponent(sku_id) + "&cd[source]=" + "OS";
            eimg.appendChild(eimgtag);
        } catch (err) {
            overall_error = overall_error.isEmpty ? err : overall_error + '|' + err;
        }

        if (overall_error != "") {
            sokrati_err = {
                "error": " _facebookPurchase: " + overall_error,
                "lead_step": "funnel_salecomplete"
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
    },
    _osExtractSkuId: function (sku_id) {
        sku_id = sku_id.toString();
        var sku_id_array = sku_id.split("|");
        var sku_ids = [];
        for (var i = 0; i < sku_id_array.length; i++) {
            if (sku_id_array[i].split(".").length > 1) {
                sku_ids.push(sku_id_array[i].split(".")[1])
            } else {
                sku_ids.push(sku_id_array[i]);
            }
        }

        return sku_ids.join("|");
    },

    _osDefaultPixel: function () {
        var paramList = {};
        (function (a) {
            try {
                sokrati.beaconParams("default", "<ITEM ID>", a)
            } catch (e) {
                console.log("Error: " + e)
            }

        })(paramList)

        if (("undefined" !== typeof (_osFacebookPixelId) && _osFacebookPixelId) &&
            ("undefined" === typeof (_osFacebookPageViewFlag) ||
                ("undefined" !== typeof (_osFacebookPageViewFlag) && _osFacebookPageViewFlag !== "false"))) {
            sokrati._callRespectiveVendorPixel("", _osFacebookPixelId, _sokChuknu._osFacebookPageView);
        }

        if ("undefined" !== typeof (_osGooglePixelId) && _osGooglePixelId) {
            sokrati._callRespectiveVendorPixel(window.location.pathname, _osGooglePixelId, _osChuknu._osGoogleRemarketingViewCategory);
        }
        if ("undefined" !== typeof (_osGoogleConversionId) && _osGoogleConversionId) {
            var googleConversionArray = _osGoogleConversionId.split(",");
            var googleConverIdHolder = [];
            var googleConversionId = "";
            for(var id = 0 ; id < googleConversionArray.length; id++){
                var conversionId = googleConversionArray[id].split("/")[0];
                googleConverIdHolder.push(conversionId);
            }
            googleConversionId = googleConverIdHolder.join(",");
            sokrati._callRespectiveVendorPixel("", googleConversionId, _osChuknu._osGoogleGlobalSiteTag);
        }
    },

    getValueFromLocalStorage: function (key) {
        var urlInfo;
        var valueToReturn;
        
        // Try localStorage first
        if (window && window.localStorage && window.localStorage.getItem) {
            try {
                var stringifiedUrlInfo = window.localStorage.getItem("urlInfo");
                if (stringifiedUrlInfo) {
                    urlInfo = JSON.parse(stringifiedUrlInfo);
                }
            } catch (error) {
                console.log("localStorage error: " + error);
            }
        }
        
        // Fallback to cookies if localStorage failed
        if (!urlInfo && document && document.cookie) {
            try {
                var cookies = document.cookie.split(';');
                for (var i = 0; i < cookies.length; i++) {
                    var cookie = cookies[i].trim();
                    if (cookie.indexOf('urlInfo=') === 0) {
                        var cookieData = cookie.substring('urlInfo='.length);
                        urlInfo = JSON.parse(decodeURIComponent(cookieData));
                        break;
                    }
                }
            } catch (error) {
                console.log("Cookie error: " + error);
            }
        }
        
        
        // Check expiry (30 days) and clean up stale data
        if (urlInfo && urlInfo._timestamp) {
            var now = new Date().getTime();
            var thirtyDays = 30 * 24 * 60 * 60 * 1000; // 30 days in milliseconds
            
            if (now - urlInfo._timestamp > thirtyDays) {
                // Data is expired, clean it up
                try {
                    if (window && window.localStorage) {
                        window.localStorage.removeItem("urlInfo");
                    }
                    document.cookie = "urlInfo=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
                } catch (cleanupError) {
                    console.log("Cleanup error: " + cleanupError);
                }
                urlInfo = null;
            }
        }
        
        if (urlInfo && !key) {
            // get all values
            valueToReturn = urlInfo;
        } else if (urlInfo && key) {
            // get value of given key
            valueToReturn = urlInfo[key];
        }
        return valueToReturn;
    },

    setValueToLocalStorage: function (dataObject) {
        if (!dataObject || typeof dataObject !== 'object') {
            console.log("Invalid data object provided to setValueToLocalStorage");
            return false;
        }
        
        // Get existing data to merge with new data
        var existingData = this.getValueFromLocalStorage() || {};
        
        // Merge new data with existing data (new data takes precedence)
        for (var key in dataObject) {
            if (dataObject.hasOwnProperty(key)) {
                existingData[key] = dataObject[key];
            }
        }
        
        // Add timestamp for expiry tracking
        existingData._timestamp = new Date().getTime();
        
        // Use the merged data for storage
        dataObject = existingData;
        
        var storageSuccess = false;
        
        // Store in localStorage first
        if (window && window.localStorage && window.localStorage.setItem) {
            try {
                window.localStorage.setItem("urlInfo", JSON.stringify(dataObject));
                storageSuccess = true;
            } catch (error) {
                // Handle quota exceeded or other localStorage errors
                if (error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
                    // Try to free up space by removing our own old data
                    try {
                        window.localStorage.removeItem("urlInfo");
                        window.localStorage.setItem("urlInfo", JSON.stringify(dataObject));
                        storageSuccess = true;
                    } catch (retryError) {
                        console.log("localStorage retry failed: " + retryError);
                    }
                } else {
                    console.log("localStorage storage error: " + error);
                }
            }
        }
        
        // Store in cookies as backup (always)
        try {
            var cookieValue = encodeURIComponent(JSON.stringify(dataObject));
            var expiry = new Date();
            expiry.setDate(expiry.getDate() + 30); // 30 days expiry
            document.cookie = "urlInfo=" + cookieValue + "; expires=" + expiry.toUTCString() + "; path=/";
        } catch (error) {
            console.log("Cookie storage error: " + error);
        }
        
        return storageSuccess;
    },


    _osGetValueFromUrl: function (keyName,urlPath){
        if(!urlPath){
            urlPath = window.location.href
        }
        var url = new URL(urlPath);
        var localStorageValue = _sokChuknu.getValueFromLocalStorage(keyName);
        var searchParamsKey = localStorageValue || url.searchParams.get(keyName);
        if(searchParamsKey == "Google_hyperlocal_lead"){
            searchParamsKey = "GOOGLE_WEB_FORM"
        }
        return searchParamsKey;
    },

    _sokratiExtractValue: function (element, attributeValue) {
        var extractedInformation = "";
        if (element.tagName.toLowerCase() == "input") {
            if (attributeValue == 'value') {
                extractedInformation = _osChuknu._chkForNull(element.value);
            } else {
                extractedInformation = _osChuknu._chkForNull(element.getAttribute(attributeValue));
            }
        } else {
            extractedInformation = _osChuknu._chkForNull(element.getAttribute(attributeValue));
        }
        return extractedInformation;
    },
};

var _osGetParameterValueFromDom = {
    _osGetZoneValue: function (leadStep) {
        var zone = "";
        var zone_1 = "";
        var overall_error = "";
        if (zone == "")
        {
            try {
                zone_1 = _sokChuknu._chkForNull(document.querySelectorAll("[id=\'zone-hidden\']")[0]);
                zone = _sokChuknu._chkForNull(_sokChuknu._sokratiExtractValue(zone_1,"value"));
            }
            catch(err) {
                overall_error = overall_error.isEmpty? err : overall_error + '|' + err;
            }
        }
        if (overall_error != "" && zone == "")
        {
            sokrati_err = {
                "error": " _osGetZoneValue: " + overall_error, "lead_step": leadStep
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
        return zone;
    },
    _osGetRegionValue: function (leadStep) {
        var region = "";
        var region_1 = "";
        var overall_error = "";
        if (region == "")
        {
            try {
                region_1 = _sokChuknu._chkForNull(document.querySelectorAll("[id=\'region-hidden\']")[0]);
                region = _sokChuknu._chkForNull(_sokChuknu._sokratiExtractValue(region_1,"value"));
            }
            catch(err) {
                overall_error = overall_error.isEmpty? err : overall_error + '|' + err;
            }
        }
        if (overall_error != "" && region == "")
        {
            sokrati_err = {
                "error": " _osGetRegionValue: " + overall_error, "lead_step": leadStep
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
        return region;
    },
    _osGetStateValue: function (leadStep) {
        var state = "";
        var state_1 = "";
        var overall_error = "";
        if (state == "")
        {
            try {
                state_1 = _sokChuknu._chkForNull(document.querySelectorAll("[id=\'state-hidden\']")[0]);
                state = _sokChuknu._chkForNull(_sokChuknu._sokratiExtractValue(state_1,"value"));
            }
            catch(err) {
                overall_error = overall_error.isEmpty? err : overall_error + '|' + err;
            }
        }
        if (overall_error != "" && state == "")
        {
            sokrati_err = {
                "error": " _osGetRegionValue: " + overall_error, "lead_step": leadStep
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
        return state;
    },
    _osGetCityValue: function (leadStep) {
        var city = "";
        var city_1 = "";
        var overall_error = "";
        if (city == "")
        {
            try {
                city_1 = _sokChuknu._chkForNull(document.querySelectorAll("[id=\'city-hidden\']")[0]);
                city = _sokChuknu._chkForNull(_sokChuknu._sokratiExtractValue(city_1,"value"));
            }
            catch(err) {
                overall_error = overall_error.isEmpty? err : overall_error + '|' + err;
            }
        }
        if (overall_error != "" && city == "")
        {
            sokrati_err = {
                "error": " _osGetCityValue: " + overall_error, "lead_step": leadStep
            };
            sokrati && sokrati.beaconParams("", "", sokrati_err);
        }
        return city;
    },
}
function _googleLeadForm(_osParamsObjs) {
    try {
        _osParamsObj = _osParamsObjs;
        _sokParams = {};
        _sokParams.cust_name = _sokChuknu._sokEvaluatePath("_osParamsObj|name");
        _sokParams.cust_phone = _sokChuknu._sokEvaluatePath("_osParamsObj|mobileNumber");
        if (_sokParams.cust_phone) {
            var phone = _sokParams.cust_phone.trim();
            if (/^\d{10}$/.test(phone)) {
                phone = "+91" + phone;
            }
            else if (/^\d{8}$/.test(phone)) {
                phone = "+502" + phone;
            }
            _sokParams.cust_phone = phone;
        }
        _sokParams.cust_email = _sokChuknu._sokEvaluatePath("_osParamsObj|email");
        _sokParams.model = _sokChuknu._sokEvaluatePath("_osParamsObj|model");
        _sokParams.interested_model = _sokChuknu._sokEvaluatePath("_osParamsObj|model");
        _sokParams.purchase_period = _sokChuknu._sokEvaluatePath("_osParamsObj|purchasePeriod");
        _sokParams.exchange_model = _sokChuknu._sokEvaluatePath("_osParamsObj|exchangeVehicle");
        _sokParams.lead_source = _sokChuknu._osGetValueFromUrl("utm_source") || "DIRECT";
        _sokParams.zone = _osGetParameterValueFromDom._osGetZoneValue("form_fill");
        _sokParams.state = _osGetParameterValueFromDom._osGetStateValue("form_fill");
        _sokParams.city = _osGetParameterValueFromDom._osGetCityValue("form_fill");
        _sokParams.region = _osGetParameterValueFromDom._osGetRegionValue("form_fill");
        // _sokParams.lead_timestamp = Date.now();
        _sokParams.lead_step = "form_fill";
        sokrati.trackParams("", "", _sokParams);
        sokrati.beaconParams("", "", _sokParams);
    } catch (err) {
        sokrati_err = {
            "error": " _sokratiGenericPixel: " + err,
            "lead_step": "form_fill",
            formType: "Sale",
        };
        sokrati && sokrati.beaconParams("", "", sokrati_err);
    }
}

function _osSetIds(_osParamsObjs) {
    try {
        _osParamsObj = _osParamsObjs;
        _sokClient = _sokChuknu._sokEvaluatePath("_osParamsObj|client_id");
        _osGooglePixelId = _sokChuknu._sokEvaluatePath("_osParamsObj|googlePixelId");
        _osGoogleConversionId = _sokChuknu._sokEvaluatePath("_osParamsObj|googleConversionId");
        if(_sokClient){
            _sokChuknu._osDefaultPixel();
        }
        var urlInfoToSet = {};
        
        // Start with existing stored parameters (preserve previous data)
        var existingData = _sokChuknu.getValueFromLocalStorage();
        if (existingData) {
            urlInfoToSet = existingData;
        }
        
        try {
            var url = new URL(window.location.href);
            var searchParams = url.searchParams;
            var hasNewParams = false;
            
            // Update parameters from URL (URL takes precedence)
            for (var entry of searchParams.entries()) {
                var key = entry[0];
                var value = entry[1];
                if (value) {
                    if (urlInfoToSet[key] !== value) {
                        urlInfoToSet[key] = value;
                        hasNewParams = true;
                    }
                }
            }
            
            // Add timestamp for expiry tracking
            if (hasNewParams || !existingData) {
                urlInfoToSet._timestamp = new Date().getTime();
            }
            
            // Only update storage if we have new parameters from URL
            if (!hasNewParams && existingData) {
                return; // No need to update storage
            }
            
        } catch (error) {
            console.log("URL parsing error: " + error);
        }
        
        // Store parameters using the centralized storage function
        if (Object.keys(urlInfoToSet).length > 0) {
            // Remove timestamp since setValueToLocalStorage will add it
            delete urlInfoToSet._timestamp;
            
            // Use the centralized storage function
            _sokChuknu.setValueToLocalStorage(urlInfoToSet);
        }
    } catch (err) {
        sokrati_err = {
            "error": " _osSetIds: " + err,
            "lead_step": "_osSetIds"
        };
        sokrati && sokrati.beaconParams("", "", sokrati_err);
    }
}

// Function to set the expiry time
function setLocalExpiry(days) {
    var now = new Date();
    return now.getTime() + (days * 24 * 60 * 60 * 1000); // Convert days to milliseconds
}

// Function to check URL parameters and set cust_from_ad localstorage if conditions are met
function setCustomerFromAdLocal(utmCampaign, utmSource, campaignType) {
    if ((utmCampaign && utmCampaign.includes('Hyperlocal_2021')) || campaignType === 'pmax') {
        var expiry = setLocalExpiry(7);
        _sokChuknu.setValueToLocalStorage({'cust_from_ad': 'true'});
        _sokChuknu.setValueToLocalStorage({'cust_from_ad_expiry': expiry});
        // Set a timeout to remove cust_from_ad after 7 days
        setTimeout(function() {
            _sokChuknu.setValueToLocalStorage({'cust_from_ad': null, 'cust_from_ad_expiry': null});
        }, expiry - Date.now());
    }
}

// Function to check URL parameters
function checkURLParams() {
    var urlParams = new URLSearchParams(window.location.search);
    var utmCampaign = urlParams.get('utm_campaign');
    var utmSource = urlParams.get('utm_source');
    var campaignType = urlParams.get('_camapign_type');

    // Call setCustomerFromAdLocal with URL parameters
    setCustomerFromAdLocal(utmCampaign, utmSource, campaignType);
}

// Check URL parameters when page loads
window.onload = function() {
    checkURLParams();
};

function _fire_call_button_pixel () {
    try {
        _sokParams = {};
        _sokParams.lead_source = _sokChuknu._osGetValueFromUrl("utm_source") || "DIRECT";
        _sokParams.zone = _osGetParameterValueFromDom._osGetZoneValue("form_fill");
        _sokParams.state = _osGetParameterValueFromDom._osGetStateValue("form_fill");
        _sokParams.city = _osGetParameterValueFromDom._osGetCityValue("form_fill");
        _sokParams.region = _osGetParameterValueFromDom._osGetRegionValue("form_fill");
        _sokParams.lead_step = "form_fill";

        sokrati._vendorPixels(_sokParams, "lead?");
    } catch (error) {}
}

function _footer_tracker(e) {
    if (window && window.gtag) {
        window.gtag("event", "footer_call_click", {});

        var urlParams = new URLSearchParams(window.location.search);
        var globalVarCampaignType = urlParams.get('_camapign_type');
        if (globalVarCampaignType === "pmax") {
            window.gtag("event", "pmax_footer_call_click", {});
        }
    }
    _fire_call_button_pixel();

}

function _header_tracker(e) {
    if (window && window.gtag) {
        window.gtag("event", "header_call_click", {});

        var urlParams = new URLSearchParams(window.location.search);
        var globalVarCampaignType = urlParams.get('_camapign_type');
        if (globalVarCampaignType === "pmax") {
            window.gtag("event", "pmax_" + eventName, {});
        }
    }
    _fire_call_button_pixel();
}

// Check URL parameters when page loads
window.onload = function() {
    try {
        var newHeaderCallBtn = document.querySelector(".header-block .details-container .contact");

        if(newHeaderCallBtn) {
            newHeaderCallBtn.addEventListener('click', _header_tracker);
        }
        checkURLParams();
    } catch (error) {
        console.log("Error: " + error)
    }
};