sap.ui.controller("problem.base.shopfloor.equipmentMaintenanceLog", {

  /*createEquipmentLog : function() {

    var equipmentNameValue = sap.ui.getCore().byId("equipmentNameCombo").getValue();
    var reasonCodeValue = sap.ui.getCore().byId("reasonCodeCombo").getValue();
    var startupTimeValue = sap.ui.getCore().byId("maintenanceStartTimeTF").getValue();
    var endupTimeValue = sap.ui.getCore().byId("maintenanceEndTimeTF").getValue();
    var statusValue = sap.ui.getCore().byId("statusDropdownBox").getValue();
    var calibrationValue = sap.ui.getCore().byId("calibrationCB").getValue();
    console.log("Value..",equipmentNameValue,reasonCodeValue,startupTimeValue,endupTimeValue);
    
   
    var aUrl1 = 'com/atachi/base/core/services/equipmentMaintenance.xsjs?';
    aUrl1 = addURLParams(aUrl1, 'cmd', 'createEquipmentLog');
    aUrl1 = addURLParams(aUrl1, 'EquipmentName', equipmentNameValue);
    aUrl1 = addURLParams(aUrl1, 'ReasonCode', reasonCodeValue);
    aUrl1 = addURLParams(aUrl1, 'StartupTime',startupTimeValue);
    aUrl1 = addURLParams(aUrl1, 'EndupTime',endupTimeValue);
    aUrl1 = addURLParams(aUrl1, 'Status',statusValue);
   // aUrl1 = addURLParams(aUrl1, 'Calibration', calibrationValue);
   
    
    
    var oResult = sap.ui.getCore().byId("serverResponseTV");
    
    
    $.ajax({
      url : aUrl1,
      method : 'GET',

      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {

        if (myTxt == undefined) {
          oResult.setText('undefined value from server');
        } else {

          oResult.setText(myTxt);
          console.log("myTxt",myTxt);
        
        }
      },
      error : function(jqXHR, textStatus, errorThrown) {
        if (jqXHR.responseText == undefined) {
          oResult.setText('undefined value from server');
        } else {

          oResult.setText(jqXHR.responseText);
          console.log("jqXHR.responseText",jqXHR);
        }
      }
    });
    
    function addURLParams(url, paranName, paramValue) {
      url = url + paranName + '=' + paramValue + '&';

      return url;
    }
    
    
  },*/
 /* getequipmentName : function (){
    
    var aUrl1 = 'com/atachi/base/core/services/equipmentMaintenance.xsjs?';
    var oResult = sap.ui.getCore().byId("serverResponseTV");    
    
    var reasoncodeStatus = sap.ui.getCore().byId("equipmentNameCombo");
    
    equipmentNameDetailsModel = new sap.ui.model.json.JSONModel();
    
    aUrl1= addURLParams(aUrl1, 'cmd', 'getequipmentName');
    
    var reasoncodeStatusTemplate = sap.ui.getCore().byId("equipmentNameTemplate");
    
    $.ajax({
      url : aUrl1,
      method : 'GET',
      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
        if (myTxt == undefined) {
          oResult.setText('undefined value from server');
        } else {
          console.log("return value",myTxt);
          equipmentNameDetailsModel.setData({contextLists:myTxt});
          sap.ui.getCore().setModel(equipmentNameDetailsModel,"equipmentNameDetailsModel");
          reasoncodeStatus.bindItems("equipmentNameDetailsModel>/contextLists/lists",reasoncodeStatusTemplate);
          
        }
      },
      error : function(jqXHR, textStatus, errorThrown) {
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
  
  },*/
  
  /*getreasonCode : function (){
    
    var aUrl2 = 'com/atachi/base/core/services/equipmentMaintenance.xsjs?';
    var oResult = sap.ui.getCore().byId("serverResponseTV");    
    
    var reasoncodeStatus = sap.ui.getCore().byId("reasonCodeCombo");
    
    reasoncodeDetailsModel = new sap.ui.model.json.JSONModel();
    
    aUrl2= addURLParams(aUrl2, 'cmd', 'getreasonCode');
    
    var reasoncodeTemplate = sap.ui.getCore().byId("reasonCodeTemplate");
    
    $.ajax({
      url : aUrl2,
      method : 'GET',
      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
        if (myTxt == undefined) {
          oResult.setText('undefined value from server');
        } else {
          console.log("reasonCode",myTxt);
          reasoncodeDetailsModel.setData({contextLists:myTxt});
          sap.ui.getCore().setModel(reasoncodeDetailsModel,"reasoncodeDetailsModel");
          reasoncodeStatus.bindItems("reasoncodeDetailsModel>/contextLists/Lists",reasoncodeTemplate);
          
        }
      },
      error : function(jqXHR, textStatus, errorThrown) {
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
  */
});