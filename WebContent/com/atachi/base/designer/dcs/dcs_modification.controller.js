sap.ui.controller("com.atachi.base.designer.dcs.dcs_modification", {
    createAttribute: function(Event) {
        var aUrl1 = 'com/atachi/base/core/services/dcs.xsjs?';
        aUrl1 = addURLParams(aUrl1, 'cmd', 'addAttribute');
        aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
        aUrl1 = addURLParams(aUrl1, 'cdsName', cdsName);
        console.log("aUrl1" + aUrl1);
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        $.ajax({
            url: aUrl1,
            method: 'GET',
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(myTxt) {
                console.log("this is from in side if");
                if (myTxt == undefined) {
                    oResult.setText('undefined value from server');
                } else {
                    oResult.setText(myTxt);
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {
                if (jqXHR.responseText == undefined) {
                    oResult.setText('undefined value from server');
                } else {
                    oResult.setText(jqXHR.responseText);
                }
            }
        });

        function addURLParams(url, paranName, paramValue) {
            url = url + paranName + '=' + paramValue + '&';
            return url;
        }
    },
    getDcsAttribute: function(Event) {
        var aUrl2 = 'com/atachi/base/core/services/dcs.xsjs?';
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var dcsAttributeTable = sap.ui.getCore().byId("dcsAttributeDataTable");
        var dcsDetailsModel = new sap.ui.model.json.JSONModel();
        aUrl2 = addURLParams(aUrl2, 'cmd', 'getDcsAttribute');
        aUrl2= addURLParams(aUrl2, 'schemaName', schemaPackName);
        aUrl2 = addURLParams(aUrl2, 'cdsName', cdsName);
        $.ajax({
            url: aUrl2,
            method: 'GET',
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(myTxt) {
                if (myTxt == undefined) {
                    oResult.setText('undefined value from server');
                } else {
                    console.log("return value", myTxt);
                    dcsDetailsModel.setData({
                        dcsRows: myTxt
                    });
                    dcsAttributeTable.setModel(dcsDetailsModel);
                    dcsAttributeTable.bindRows("/dcsRows/entries");
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {
                if (jqXHR.responseText == undefined) {
                    oResult.setText('undefined value from server');
                } else {
                    oResult.setText(jqXHR.responseText);
                }
            }
        });

        function addURLParams(url, paranName, paramValue) {
            url = url + paranName + '=' + paramValue + '&';
            return url;
        }
    },
});