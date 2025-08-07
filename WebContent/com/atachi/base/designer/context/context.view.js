sap.ui.jsview("com.atachi.base.designer.context.context", {
    getControllerName: function() {
        return "com.atachi.base.designer.context.context";
    },
    createContent: function(oController) {
        var productionLineNameLabel = new sap.ui.commons.Label({ text: "ProductionLine Name:" });
        var productionLineNameTF = sap.ui.getCore().byId("productionLineNameTF");
        if (productionLineNameTF === undefined)
            productionLineNameTF = new sap.ui.commons.DropdownBox("productionLineNameTF", {
                tooltip: "ProductionLine Name",
                editable: true,
                change: function(oEvent) {
                    workCenterNameTF.removeAllItems();
                    equipmentNameTF.removeAllItems();
                    var selectedFactoryName = productionLineNameTF.getValue();
                    var oAttributeMapData = {};
                    oAttributeMapData.EntityName = "ConfigurationValues";
                    oAttributeMapData.Condition = [{ ColumnName: "EntityName", Value: selectedFactoryName }, { ColumnName: "ConfigurationName", Value: CONFIGURATION_NAME }, { ColumnName: "ConfigurationAttribute.AttributeName", Value: 'WorkCenter' }];
                    oAttributeMapData.OrderBy = [{ ColumnName: "EntityName", Desc: false }];
                    oAttributeMapData.schemaName = schemaPackName;
                    oAttributeMapData.cdsName = cdsName;
                    $.ajax({
                        type: "POST",
                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                        contentType: "application/json",
                        data: JSON.stringify(oAttributeMapData),
                        dataType: "json",
                        success: function(data) {
                            if (data != "") {
                                var UserCertificatesStr = null;
                                for (var index = 0; index < data.length; index++) {
                                    UserCertificatesStr = data[index].AttributeValues.split(";");
                                    for (var index1 = 0; index1 < UserCertificatesStr.length; index1++) {
                                        if (UserCertificatesStr[index1] != "") workCenterNameTF.addItem(new sap.ui.core.ListItem({ text: UserCertificatesStr[index1] }));
                                    }
                                }
                                if (UserCertificatesStr !== null && UserCertificatesStr.length > 0) {
                                    console.log("DEBUG: Selected workCenter value=" + UserCertificatesStr[0]);
                                    workCenterNameTF.setValue(UserCertificatesStr[0]);
                                    try {
                                        workCenterNameTF.fireChange();
                                    } catch (e) {}
                                }
                            }
                        }
                    });
                }
            });
        var factoryNameLabel = new sap.ui.commons.Label({ text: "Factory Name:" });
        var factoryNameTF = sap.ui.getCore().byId("factoryNameTF");
        if (factoryNameTF === undefined) factoryNameTF = new sap.ui.commons.DropdownBox("factoryNameTF", {
            tooltip: "Factory Name",
            editable: true,
            change: function(oEvent) {
                productionLineNameTF.removeAllItems();
                workCenterNameTF.removeAllItems();
                equipmentNameTF.removeAllItems();
                var selectedFactoryName = factoryNameTF.getValue();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "ConfigurationValues";
                oAttributeMapData.Condition = [{ ColumnName: "EntityName", Value: selectedFactoryName }, { ColumnName: "ConfigurationName", Value: CONFIGURATION_NAME }, { ColumnName: "ConfigurationAttribute.AttributeName", Value: 'ProductionLine' }];
                oAttributeMapData.OrderBy = [{ ColumnName: "EntityName", Desc: false }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData),
                    dataType: "json",
                    success: function(data) {
                        if (data != "") {
                            var UserCertificatesStr = null;
                            for (var index = 0; index < data.length; index++) {
                                UserCertificatesStr = data[index].AttributeValues.split(";");
                                for (var index1 = 0; index1 < UserCertificatesStr.length; index1++) {
                                    if (UserCertificatesStr[index1] != "") productionLineNameTF.addItem(new sap.ui.core.ListItem({ text: UserCertificatesStr[index1] }));
                                }
                            }
                            if (UserCertificatesStr !== null && UserCertificatesStr.length > 0) {
                                console.log("DEBUG: Selected Factory value=" + UserCertificatesStr[0]);
                                productionLineNameTF.setValue(UserCertificatesStr[0]);
                                try {
                                    productionLineNameTF.fireChange();
                                } catch (e) {}
                            }
                        }
                    }
                });
            }
        });
        var workCenterNameLabel = new sap.ui.commons.Label({ text: "WorkCenter Name:" });
        var workCenterNameTF = sap.ui.getCore().byId("workCenterNameTF");
        if (workCenterNameTF === undefined) workCenterNameTF = new sap.ui.commons.DropdownBox("workCenterNameTF", {
            tooltip: "WorkCenter Name",
            editable: true,
            change: function(oEvent) {
                equipmentNameTF.removeAllItems();
                var selectedworkCenterName = workCenterNameTF.getValue();
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "ConfigurationValues";
                oAttributeMapData.Condition = [{ ColumnName: "EntityName", Value: selectedworkCenterName }, { ColumnName: "ConfigurationName", Value: CONFIGURATION_NAME }, { ColumnName: "ConfigurationAttribute.AttributeName", Value: 'Equipment' }];
                oAttributeMapData.OrderBy = [{ ColumnName: "EntityName", Desc: false }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData),
                    dataType: "json",
                    success: function(data) {
                        if (data != "") {
                            var UserCertificatesStr = null;
                            for (var index = 0; index < data.length; index++) {
                                UserCertificatesStr = data[index].AttributeValues.split(";");
                            }
                            console.log("UserCertificatesStr---", UserCertificatesStr);
                            var array = [];
                            var viewData = {};
                            viewData.EntityName = "EquipmentMaintenanceLog";
                            viewData.Condition = [{ ColumnName: "Status", Value: "Down" }];
                            viewData.Projection = { EquipmentObj: true };
                            viewData.schemaName = schemaPackName;
                            viewData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(viewData),
                                dataType: "json",
                                success: function(data) {
                                    var result = data;
                                    console.log("result1234", result);
                                    for (var index = 0; index < data.length; index++) {
                                        var equipmentObjects = data[index].EquipmentObj;
                                        for (var index1 = 0; index1 < UserCertificatesStr.length; index1++) {
                                            if (UserCertificatesStr[index1] == equipmentObjects) {
                                                UserCertificatesStr.splice(index1, 1);
                                            }
                                        }
                                    }
                                    console.log("UserCertificatesStr2", UserCertificatesStr);
                                    for (var i = 0; i < UserCertificatesStr.length - 1; i++) {
                                        equipmentNameTF.addItem(new sap.ui.core.ListItem({ text: UserCertificatesStr[i] }));
                                    }
                                }
                            });
                        }
                    }
                });
            }
        });
        var equipmentNameLabel = new sap.ui.commons.Label({ text: "Equipment Name:" });
        var equipmentNameTF = sap.ui.getCore().byId("equipmentNameTF");
        if (equipmentNameTF === undefined) equipmentNameTF = new sap.ui.commons.DropdownBox("equipmentNameTF", {
            tooltip: "Equipment Name",
            editable: true
        });
        var operationNameLabel = new sap.ui.commons.Label({ text: "Operation Name:" });
        var operationNameTF = sap.ui.getCore().byId("operationNameTF");
        if (operationNameTF === undefined) operationNameTF = new sap.ui.commons.DropdownBox("operationNameTF", {
            tooltip: "Operation Name",
            editable: true
        });
        var workFlowNameLabel = new sap.ui.commons.Label({ text: "WorkFlow Name:" });
        var workFlowNameTF = sap.ui.getCore().byId("workFlowNameTF");
        if (workFlowNameTF === undefined) workFlowNameTF = new sap.ui.commons.DropdownBox("workFlowNameTF", {
            tooltip: "WorkFlow Name",
            editable: true,
            change: function(oEvent) {
                console.log("operation fire change.");
                operationNameTF.unbindItems();
                var workflowName = workFlowNameTF.getValue();
                var OperationMapData = {};
                OperationMapData.EntityName = "WorkflowStep";
                OperationMapData.Projection = { SourceName: true };
                OperationMapData.Condition = [{ ColumnName: "WorkflowNameParam.WorkflowName", Value: workflowName }];
                OperationMapData.OrderBy = [{ ColumnName: "SourceName", Desc: false }];
                operationModel = new sap.ui.model.json.JSONModel();
                OperationMapData.schemaName = schemaPackName;
                OperationMapData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(OperationMapData),
                    dataType: "json",
                    success: function(data) {
                        operationModel.setData({ operationunitRows: data });
                        sap.ui.getCore().setModel(operationModel, "operationunitRows");
                        operationNameTF.bindItems("operationunitRows>/operationunitRows", operationTemplate);
                    }
                });
            }
        });
        operationTemplate = new sap.ui.core.ListItem({ text: "{operationunitRows>SourceName}" });
        equipmentTemplate = new sap.ui.core.ListItem({ text: "{equipmentCombine>AttributeValues}" });
        factoryTemplate = new sap.ui.core.ListItem({ text: "{factoryunitRows>FactoryName}" });
        productionLineTemplate = new sap.ui.core.ListItem({ text: "{productionLineCombine>AttributeValues}" });
        workflowIdTemplate = new sap.ui.core.ListItem({ text: "{workflowunitRows>WorkflowName}" });
        workCenterTemplate = new sap.ui.core.ListItem({ text: "{workCenterCombine>AttributeValues}" });
        var workFlowMapData = {};
        workFlowMapData.EntityName = "Workflow";
        workFlowMapData.OrderBy = [{ ColumnName: "WorkflowName", Desc: false }];
        workFlowMapData.Projection = { WorkflowName: true };
        workFlowModel = new sap.ui.model.json.JSONModel();
        workFlowMapData.schemaName = schemaPackName;
        workFlowMapData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(workFlowMapData),
            dataType: "json",
            success: function(data) {
                workFlowModel.setData({ workflowunitRows: data });
                sap.ui.getCore().setModel(workFlowModel, "workflowunitRows");
                workFlowNameTF.bindItems("workflowunitRows>/workflowunitRows", workflowIdTemplate);
                try {
                    workFlowNameTF.fireChange();
                } catch (e) {}
            }
        });
        var FactoryMapData = {};
        FactoryMapData.EntityName = "Factory";
        FactoryMapData.Projection = { FactoryName: true };
        FactoryMapData.OrderBy = [{ ColumnName: "FactoryName", Desc: false }];
        factoryComboModel = new sap.ui.model.json.JSONModel();
        FactoryMapData.schemaName = schemaPackName;
        FactoryMapData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(FactoryMapData),
            dataType: "json",
            success: function(data) {
                if (data != "") {
                    factoryComboModel.setData({ factoryunitRows: data });
                    sap.ui.getCore().setModel(factoryComboModel, "factoryunitRows");
                    factoryNameTF.bindItems("factoryunitRows>/factoryunitRows", factoryTemplate);
                    if (data !== null && data.length > 0) {
                        console.log("DEBUG: Selected factory value=" + data[0].FactoryName);
                        factoryNameTF.setValue(data[0].FactoryName);
                        try {
                            factoryNameTF.fireChange();
                        } catch (e) {}
                    }
                }
            }
        });
        var serverResponseTV = sap.ui.getCore().byId("serverResponseContext");
        if (serverResponseTV === undefined) serverResponseTV = new sap.ui.commons.TextView("serverResponseContext", { tooltip: "Results" });
        serverResponseTV.setText("");
        var createContextGotoApp = new sap.ui.commons.Button({
            text: "Create Context and goto ShopFloor",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: createContextApp
        });
        function verifyInputField() {
            if (productionLineNameTF.getValue() == null || productionLineNameTF.getValue() == '') {
                productionLineNameTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", " Production LineName", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (factoryNameTF.getValue() == null || factoryNameTF.getValue() == '') {
                factoryNameTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", " Factory Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (equipmentNameTF.getValue() == null || equipmentNameTF.getValue() == '') {
                equipmentNameTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", " Equipment Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (operationNameTF.getValue() == null || operationNameTF.getValue() == '') {
                operationNameTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", " Operation Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (workFlowNameTF.getValue() == null || workFlowNameTF.getValue() == '') {
                factoryNameTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", " WorkFlow Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (workCenterNameTF.getValue() == null || workCenterNameTF.getValue() == '') {
                workCenterNameTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", " WorkCenter Name", ValidationMessages.ATA_0016_EMPTY);
                return false;
            }
            return true;
        }
        var currentDate = new Date();
        var currentHours = currentDate.getHours();
        var minute = currentDate.getMinutes();
        var currentHour = '';
        console.log("currentHour---", currentHours);
        console.log("minute---", minute);
        var currentTimeH = (currentHours * 3600000);
        console.log("currentTimeH_M---", currentTimeH);
        var currentTimeM = (minute * 60000);
        console.log("currentTimeM_M---", currentTimeM);
        var sum = +currentTimeH + +currentTimeM;
        console.log("sum---", sum);
        var shift = '';
        var millisecondsStartTime = '';
        var millisecondsEndTime = '';
        var strHour = '';
        var ShiftMapData = {};
        ShiftMapData.EntityName = "Shift";
        ShiftMapData.Projection = { ShiftName: true, StartTime: true, EndTime: true };
        shiftModel = new sap.ui.model.json.JSONModel();
        ShiftMapData.schemaName = schemaPackName;
        ShiftMapData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(ShiftMapData),
            dataType: "json",
            success: function(data) {
                if (data != "") {
                    for (var index = 0; index < data.length; index++) {
                        var startTime = data[index].StartTime;
                        console.log("ShiftStart--", data[index].ShiftName);
                        console.log("startTime", startTime);
                        var formattedStart_time = startTime.split(" ");
                        var StartAMPM = formattedStart_time[1];
                        var StartTime = formattedStart_time[0].split(":");
                        var startHour = StartTime[0];
                        console.log("startHour", startHour);
                        var startMinute = StartTime[1];
                        console.log("startMinute", startMinute);
                        if (StartAMPM == "PM") {
                            strHour = +startHour + 12;
                            console.log("strHour", strHour);
                            var hr = strHour * 3600000;
                            var mn = startMinute * 60000;
                            millisecondsStartTime = +hr + +mn;
                            console.log("millisecondsStartTime", millisecondsStartTime);
                        } else {
                            var hr = startHour * 3600000;
                            var mn = startMinute * 60000;
                            millisecondsStartTime = +hr + +mn;
                            console.log("millisecondsStartTime1", millisecondsStartTime);
                        }
                        var endTime = data[index].EndTime;
                        console.log("endTime", endTime);
                        var formattedEnd_time = endTime.split(" ");
                        var EndAMPM = formattedEnd_time[1];
                        var EndTime = formattedEnd_time[0].split(":");
                        var endHour = EndTime[0];
                        console.log("endHour", endHour);
                        var endMinute = EndTime[1];
                        console.log("endMinute", endMinute);
                        if (EndAMPM == "PM") {
                            var enHour = +endHour + 12;
                            console.log("enHour", enHour);
                            var hr1 = enHour * 3600000;
                            var mn1 = endMinute * 60000;
                            millisecondsEndTime = +hr1 + +mn1;
                            console.log("millisecondsEndTime", millisecondsStartTime);
                        } else {
                            var hr = endHour * 3600000;
                            var mn = endMinute * 60000;
                            millisecondsEndTime = +hr + +mn;
                            console.log("millisecondsEndTime1", millisecondsStartTime);
                        }
                        if (sum >= millisecondsStartTime && sum <= millisecondsEndTime) {
                            shift = data[index].ShiftName;
                            console.log("shift---", shift);
                        }
                    }
                }
            }
        });
        function createContextApp() {
            configNameGlobal = "";
            SHOPFLOOR_OPERATION_NAME = operationNameTF.getValue();
            if (verifyInputField()) {
                var oAttributeMapData = {};
                oAttributeMapData.EntityName = "ConfigurationValues";
                oAttributeMapData.OrderBy = [{ ColumnName: "EntityName", Desc: false }];
                oAttributeMapData.Condition = [{ ColumnName: "EntityName", Value: SHOPFLOOR_OPERATION_NAME }, { ColumnName: "ConfigurationName", Value: CONFIGURATION_NAME }];
                oAttributeMapData.schemaName = schemaPackName;
                oAttributeMapData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(oAttributeMapData),
                    dataType: "json",
                    success: function(data) {
                        var returnValue = data;
                        console.log("getConfigurationNameByEntityName=" + returnValue);
                        if (returnValue != null && returnValue.length > 0) {
                            configNameGlobal = returnValue[returnValue.length - 1].ConfigurationName;
                            var contextData = {};
                            contextData.EmployeeName = sessionUserId;
                            contextData.ProductionLineName = productionLineNameTF.getValue();
                            contextData.FactoryName = factoryNameTF.getValue();
                            contextData.EquipmentName = equipmentNameTF.getValue();
                            contextData.OperationName = operationNameTF.getValue();
                            contextData.ComputerName = "BISLA";
                            contextData.IPAddress = "192.19.8.1";
                            contextData.ContextStartTime = new Date();
                            contextData.ContextEndTime = new Date();
                            contextData.WorkFlowName = workFlowNameTF.getValue();
                            contextData.WorkCenterName = workCenterNameTF.getValue();
                            contextData.Shift = shift;
                            var createJSONData = {};
                            createJSONData.JSONEntityData = contextData;
                            createJSONData.schemaName = schemaPackName;
                            createJSONData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/"+schemaPackName+"/xsds/designer/CreateContext.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(createJSONData),
                                dataType: "json",
                                success: function(response) {
                                    console.log("Result==>", response);
                                    serverResponseTV.setText("Context Created", JSON.stringify(response));
                                    var getEmployeeData = {};
                                    getEmployeeData.EntityName = "Context";
                                    getEmployeeData.Condition = [{ ColumnName: "EmployeeName", Value: sessionUserId }];
                                    getEmployeeData.OrderBy = [{ ColumnName: "ContextId", Desc: true }];
                                    getEmployeeData.schemaName = schemaPackName;
                                    getEmployeeData.cdsName = cdsName;
                                    $.ajax({
                                        type: "POST",
                                        url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                                        contentType: "application/json",
                                        data: JSON.stringify(getEmployeeData),
                                        dataType: "json",
                                        success: function(employeeresult) {
                                            var resultJSON = employeeresult;
                                            if (resultJSON != null || resultJSON.length > 0) {
                                                CONTEXT_OBJECT = resultJSON[0];
                                                SHOPFLOOR_OPERATION_NAME = CONTEXT_OBJECT.OperationName;
                                                WORKFLOW_NAME = CONTEXT_OBJECT.WorkFlowName;
                                                shopfloorTab.setTitle(new sap.ui.core.Title({
                                                    text: "SHOP FLOOR [ " + SHOPFLOOR_OPERATION_NAME + " ] [ " + CONFIGURATION_NAME + " ]",
                                                    icon: "images/shopping.png"
                                                }));
                                            } else {
                                                oResult.setText("Unable to get context object using session user name");
                                            }
                                        },
                                        error: function(response) {
                                            console.log("Request Failed==>", response);
                                            if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                                            else serverResponseTV.setText("Invalid Employee Id");
                                        },
                                    });
                                },
                                error: function(response) {
                                    console.log("Request Failed==>", response);
                                    if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                                    else serverResponseTV.setText("Invalid Service Name");
                                },
                            });
                        } else {
                            serverResponseTV.setText(SHOPFLOOR_OPERATION_NAME + ' Operation is not available with active configuration ' + CONFIGURATION_NAME);
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) serverResponseTV.setText(JSON.stringify(response.responseText));
                        else serverResponseTV.setText("Invalid Service Name");
                    }
                });
            }
        }
        var cancelButton = new sap.ui.commons.Button({
            text: "Cancel",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: oController.cancelContextAction
        });
      
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '770px',
            height: '400px',
            columns: 7,
            widths: ['140px', '180px', '100px', '100px', '100px', '100px', '50px']
        });
        layoutUnit.createRow(workFlowNameLabel, workFlowNameTF);
        layoutUnit.createRow(operationNameLabel, operationNameTF);
        layoutUnit.createRow(factoryNameLabel, factoryNameTF);
        layoutUnit.createRow(productionLineNameLabel, productionLineNameTF);
        layoutUnit.createRow(workCenterNameLabel, workCenterNameTF);
        layoutUnit.createRow(equipmentNameLabel, equipmentNameTF);
        var createContextCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        createContextCellMLC.setColSpan(2);
        createContextCellMLC.addContent(createContextGotoApp);
        layoutUnit.createRow(createContextCellMLC);
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(5);
        serverResponseMLC.addContent(serverResponseTV);
        layoutUnit.createRow(serverResponseMLC);
        return layoutUnit;
    }
});