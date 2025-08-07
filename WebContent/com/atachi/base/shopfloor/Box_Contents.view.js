sap.ui.jsview("com.atachi.base.shopfloor.Box_Contents", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Box_Contents";
    },
    createContent: function(oController) {
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5
        });
        ServerResponse = sap.ui.getCore().byId("ServerResponse");
        var btnClicked = '';
        var btnStatus = '';
        var btnSearchClicked = '';
        btnSearchClicked = 'GetData';
        if (ServerResponse === undefined) ServerResponse = new sap.ui.commons.TextView("ServerResponse", {
            tooltip: "Results",
            design: sap.ui.commons.TextViewDesign.H5
        });
        ServerResponse.setText("");
        var consumedCols = {
            "cols": [{
                "ColumnName": "Box Number",
                "BindingAttribute": "BoxNumber/BoxNumber",
                "width": "130px"
            }, {
                "ColumnName": "Unit Number",
                "BindingAttribute": "UnitKey",
                "width": "130px"
            }, {
                "ColumnName": "Creation User",
                "BindingAttribute": "BoxNumber/CreationUser",
                "width": "130px"
            }, {
                "ColumnName": "Creation Time",
                "BindingAttribute": "CreationTime", //BoxNumber/
                "width": "130px"
            }, {
                "ColumnName": "Close User",
                "BindingAttribute": "BoxNumber/CloseUser",
                "width": "130px"
            }, {
                "ColumnName": "Close Time",
                "BindingAttribute": "CloseTime", //BoxNumber/
                "width": "130px"
            }, {
                "ColumnName": "ReOpen User",
                "BindingAttribute": "BoxNumber/ReOpenUser",
                "width": "130px"
            }, {
                "ColumnName": "ReOpen Time",
                "BindingAttribute": "ReOpenTime", //BoxNumber/
                "width": "130px"
            }, {
                "ColumnName": "Add User",
                "BindingAttribute": "AddUser",
                "width": "130px"
            }, {
                "ColumnName": "Add Time",
                "BindingAttribute": "AddTime",
                "width": "140px"
            }, {
                "ColumnName": "Removal User",
                "BindingAttribute": "RemovalUser",
                "width": "130px"
            }, {
                "ColumnName": "Removal Time",
                "BindingAttribute": "RemovalTime",
                "width": "130px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "BoxNumber/Status",
                "width": "130px"
            }]
        };
        var consumedCols1 = {
            "cols1": [{
                "ColumnName": "Box Number",
                "BindingAttribute": "BoxNumber/BoxNumber",
                "width": "130px"
            }, {
                "ColumnName": "Action User",
                "BindingAttribute": "ActionUser",
                "width": "130px"
            }, {
                "ColumnName": "Action Taken",
                "BindingAttribute": "Action",
                "width": "130px"
            }, {
                "ColumnName": "Action Date",
                "BindingAttribute": "ActionDate",
                "width": "130px"
            }, {
                "ColumnName": "BoxContent Tracking Number",
                "BindingAttribute": "BoxContentTrackingNumber",
                "width": "130px"
            }]
        };
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1000px',
            columns: 6,
            widths: ['500px', '120px', '100px', '100px', '100px', '100px']
        });
        layoutunitCell = new sap.ui.commons.layout.MatrixLayoutCell();
        layoutunitCell.setColSpan(6);
        var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '800px',
            columns: 7,
            widths: ['100px', '120px', '100px', '100px', '100px', '100px', '100px']
        });
        var unitNumberLabel = new sap.ui.commons.Label({
            text: "Unit Number:",
            required: true
        });
        unitNumberTF = new sap.ui.commons.TextField({
            width: '120px'
        });
        unitNumberBtn = new sap.ui.commons.Button({
            text: "Box Search",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '92px',
            press: function() {
                btnSearchClicked = 'GetData';
                unitNumberBtn.setEnabled(false);
                onChangeUnitNumber();
                onChangeHistory();
                unitNumberBtn.setEnabled(true);
            }
        });
        var boxNumberLabel = new sap.ui.commons.Label({
            text: "Box Number:",
            required: true
        });
        boxNumberTF = new sap.ui.commons.TextField({
            width: '120px',
            change: function() {
                btnSearchClicked = 'GetData';
                onChangeUnitNumber();
                onChangeHistory();
            }
        });
        newBoxBtn = new sap.ui.commons.Button({
            text: "New Box",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '92px',
            press: function() {
                btnClicked = 'New Box';
                btnSearchClicked = '';
                btnStatus = 'Open';
                if (validatingFields()) {
                    ServerResponse.setText("");
                    creatingNewBox();
                }
            }
        });
        closeBtn = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '92px',
            press: function() {
                btnClicked = 'Close';
                btnStatus = 'Close';
                closeBtn.setEnabled(false);
                if (validatingFields()) {
                    ServerResponse.setText("");
                    creatingNewBox();
                }
            }
        });
        openBtn = new sap.ui.commons.Button({
            text: "ReOpen",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '92px',
            press: function() {
                btnClicked = 'ReOpen';
                btnStatus = 'ReOpen';
                openBtn.setEnabled(false);
                if (validatingFields()) {
                    ServerResponse.setText("");
                    creatingNewBox();
                }
            }
        });
        addBtn = new sap.ui.commons.Button({
            text: "Add",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '92px',
            press: function() {
                btnClicked = 'Add';
                addBtn.setEnabled(false);
                if (validatingFields()) {
                    ServerResponse.setText("");
                    UnitNumberValidation(unitNumberTF.getValue())
                }
            }
        });

        function UnitNumberValidation(unitNumber) {
            console.log("Inside");
            var UnitNumbers;
            var HeadTextData = {};
            HeadTextData.EntityName = "Unit";
            HeadTextData.Condition = [{ ColumnName: "UnitNumber", Value: unitNumber }];
            HeadTextData.Projection = {
                UnitNumber: true
            };
            HeadTextData.schemaName = schemaPackName;
            HeadTextData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(HeadTextData),
                dataType: "json",
                async: false,
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(data) {
                    if (data.length > 0) creatingNewBox();
                    else mbox("INFO", "Unit Number", "Enter UnitNumber is Invalid : :" + unitNumber);
                    unitNumberTF.setValue("");
                    addBtn.setEnabled(true);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        removeBtn = new sap.ui.commons.Button({
            text: "Remove All",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '92px',
            press: function() {
                btnClicked = 'RemoveAll';
                btnStatus = 'RemoveAll';
                if (validatingFields()) {
                    ServerResponse.setText("");
                    creatingNewBox();
                }
            }
        });
        removeUnitBtn = new sap.ui.commons.Button({
            text: "Remove Unit",
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '92px',
            press: function() {
                btnClicked = 'RemoveUnit';
                btnStatus = 'RemoveUnit';
                if (validatingFields()) {
                    ServerResponse.setText("");
                    var unitNumber = unitNumberTF.getValue();
                    if (unitNumber != null && unitNumber != "") {
                        creatingNewBox();
                    } else {
                        ServerResponse.setText("Please Enter UnitNumber");
                    }
                }
            }
        });
        var unitStatusDataTable = new sap.ui.table.DataTable({
            title: "Box Content Details",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var boxHistoryTable = new sap.ui.table.DataTable({
            title: "Box History",
            visibleRowCount: 6,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        function setEnableFun() {
            unitNumberBtn.setEnabled(true);
            newBoxBtn.setEnabled(true);
            removeBtn.setEnabled(true);
            removeUnitBtn.setEnabled(true);
            closeBtn.setEnabled(true);
            openBtn.setEnabled(true);
            addBtn.setEnabled(true);
        }

        function setDisableFun() {}

        function validatingFields() {
            console.log("In validatingFields start");
            console.log("unitNumberTF.getValue(): ", unitNumberTF.getValue(), "boxNumberTF.getValue(): ", boxNumberTF.getValue());
            if (unitNumberTF.getValue() != null && unitNumberTF.getValue() != '' && boxNumberTF.getValue() != null && boxNumberTF.getValue() != '' && btnClicked != 'New Box') {
                return true;
            } else if (unitNumberTF.getValue() != null && unitNumberTF.getValue() != '' && (boxNumberTF.getValue() != null && boxNumberTF.getValue() != '') && btnClicked == 'New Box') {
                sap.ui.commons.MessageBox.show("Box Number Field Must Be Empty When Creating New Box. It Is An Auto Genrated Number.", "ERROR", "New Box");
                setEnableFun();
            } else if ((unitNumberTF.getValue() == null || unitNumberTF.getValue() == '') && (boxNumberTF.getValue() == null || boxNumberTF.getValue() == '') && btnClicked == 'New Box') {
                return true;
            } else if ((boxNumberTF.getValue() == null || boxNumberTF.getValue() == '') && btnClicked != 'New Box') {
                sap.ui.commons.MessageBox.show("Please Enter Any Box Number.", "ERROR", "Box Contents");
                setEnableFun();
            } else {
                setEnableFun();
                return true;
            }
            console.log("In validatingFields end");
        }

        function validatingBoxData() {
            ServerResponse.setText("");
            var boxNumber = boxNumberTF.getValue();
            var conModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
            viewData.EntityName = "Box";
            if (boxNumber != null && boxNumber != "") viewData.Match = { BoxNumber: boxNumber };
            viewData.Projection = { BoxNumber: true };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(unitDatavalue) {
                    if (unitDatavalue != null && unitDatavalue.length > 0) {
                        if (unitDatavalue[0].BoxNumber == boxNumber && btnClicked == 'New Box') {
                            sap.ui.commons.MessageBox.show("Please Box Number Is Already Existed. Please Create Another Box.", "ERROR", "New Box");
                            return false;
                        } else {
                            return true;
                        }
                    } else {
                        return true;
                    }
                    unitNumberBtn.setEnabled(true);
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
        }

        function clearAllfields() {
            ServerResponse.setText("");
            unitStatusDataTable.destroyNoData();
            unitStatusDataTable.clearSelection();
            boxHistoryTable.destroyNoData();
            boxHistoryTable.clearSelection();
        }
        clearAllfields();
        unitStatusDataTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = unitStatusDataTable.getModel();
            var boxnumber = data.getProperty("BoxNumber/BoxNumber", selectedRowIndex);
            var unitnumber = data.getProperty("UnitKey", selectedRowIndex);
            console.log("boxnumber:" + boxnumber + "" + unitnumber);
            boxNumberTF.setValue(boxnumber);
            unitNumberTF.setValue(unitnumber);
            btnSearchClicked = 'GetData';
            onChangeUnitNumber();
            onChangeHistory();
            unitStatusDataTable.clearSelection();
        });
        boxHistoryTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var data = boxHistoryTable.getModel();
            var boxnumber = data.getProperty("BoxNumber/BoxNumber", selectedRowIndex);
            var unitnumber = data.getProperty("BoxContentTrackingNumber", selectedRowIndex);
            console.log("boxnumber:" + boxnumber + "" + unitnumber);
            boxNumberTF.setValue(boxnumber);
            btnSearchClicked = 'GetData';
            onChangeUnitNumber();
            onChangeHistory();
            boxHistoryTable.clearSelection();
        });

        function creatingNewBox() {
            console.log("In creatingNewBox() start");
            console.log("btnClicked: ", btnClicked);
            console.log("unitNumberTF ", unitNumberTF.getValue());
            console.log("boxNumberTF", boxNumberTF.getValue());
            var unitNumber = unitNumberTF.getValue();
            var viewData = {};
            viewData.unitNumber = unitNumber;
            viewData.boxNumber = boxNumberTF.getValue();
            viewData.userId = sessionUserId.toString();
            viewData.btnClicked = btnClicked;
            viewData.btnStatusBtn = btnStatus;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/CreateBoxContent.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(unitDatavalue) {
                    var responseMsg = 'responseMsg';
                    boxNumberTF.setValue(unitDatavalue.BoxNumber);
                    var resVar = unitDatavalue.BoxNumber;
                    unitNumberBtn.setEnabled(true);
                    onChangeUnitNumber();
                    onChangeHistory();
                    ServerResponse.setText(unitDatavalue);
                    if (btnClicked != null && btnClicked != undefined && btnClicked != '' && btnClicked == 'New Box') {
                        ServerResponse.setText("Box " + resVar + " Created Successfully");
                    }
                }
            });
            setEnableFun();
            console.log("In creatingNewBox() end");
        }
        // this function is use to call change event if unit no is changed.
        function onChangeUnitNumber() {
            console.log("In onChangeUnitNumber start");
            ServerResponse.setText("");
            var unitNumber = unitNumberTF.getValue();
            var conModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
            var tempData = [];
            viewData.EntityName = "BoxContents";
            viewData.TimeZone = [{ ColumnName: "BOX_CreationTime" }, { ColumnName: "BOX_CloseTime" }, { ColumnName: "BOX_ReOpenTime" }, { ColumnName: "AddTime" }, { ColumnName: "RemovalTime" }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            if (btnSearchClicked == "GetData") {
                console.log("btnSearchClicked: " + btnSearchClicked);
                if ((boxNumberTF.getValue() != null && boxNumberTF.getValue() != '') && (unitNumber == null || unitNumber == '')) {
                    viewData.Match = { BoxNumber: { BoxNumber: boxNumberTF.getValue() } };
                } else if (unitNumber != null && unitNumber != '' && boxNumberTF.getValue() != null && boxNumberTF.getValue() != '') {
                    viewData.Match = { BoxNumber: { BoxNumber: boxNumberTF.getValue() }, UnitKey: unitNumber };
                }
            }
            console.log("After 1 ");
            viewData.OrderBy = [{ ColumnName: "BoxNumber.BoxNumber", Desc: true }];
            viewData.Projection = {
                BoxNumber: { BoxNumber: true, CreationUser: true, CreationTime: true, CloseUser: true, CloseTime: true, ReOpenUser: true, ReOpenTime: true, Status: true },
                UnitKey: true,
                AddUser: true,
                AddTime: true,
                RemovalUser: true,
                RemovalTime: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(unitDatavalue) {
                    console.log("In success");
                    if (unitDatavalue != null && unitDatavalue.length > 0) {
                        var j = 0;
                        for (var i = 0; i < unitDatavalue.length; i++) {
                            if (unitDatavalue[i].UnitKey != null && unitDatavalue[i].UnitKey != undefined && unitDatavalue[i].UnitKey != '') {
                                tempData[j] = unitDatavalue[i];
                                j++;
                            }
                        }
                        console.log("tempData: ", tempData);
                        console.log("In success unitDatavalue not null and length >0");
                        var conModel = new sap.ui.model.json.JSONModel();
                        conModel.setData({ rows: tempData, consumedCols: consumedCols });
                        unitStatusDataTable.setModel(conModel);
                        unitStatusDataTable.bindAggregation("columns", "/consumedCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        unitStatusDataTable.bindRows("/rows");
                        unitNumberBtn.setEnabled(true);
                    } else {
                        ServerResponse.setText("Please Select Valid Operation.");
                        unitNumberBtn.setEnabled(true);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
            console.log("In onChangeUnitNumber end");
        }

        function onChangeHistory() {
            console.log("btnSearchClicked", btnSearchClicked, "boxNumberTF.getValue() ", boxNumberTF.getValue());
            ServerResponse.setText("");
            var unitNumber = unitNumberTF.getValue();
            var conModel = new sap.ui.model.json.JSONModel();
            boxHistoryTable.destroyNoData();
            boxHistoryTable.clearSelection();
            var viewData = {};
            viewData.EntityName = "BoxHistory";
            if (btnSearchClicked == 'GetData') {
                if ((boxNumberTF.getValue() != null && boxNumberTF.getValue() != '')) {
                    viewData.Match = { BoxNumber: { BoxNumber: boxNumberTF.getValue() } };
                }
            }
            viewData.OrderBy = [{
                ColumnName: "BoxNumber.BoxNumber",
                Desc: true
            }];
            viewData.Projection = { BoxNumber: { BoxNumber: true }, ActionUser: true, Action: true, ActionDate: true, BoxContentTrackingNumber: true };
            viewData.TimeZone = [{
                ColumnName: "ActionDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(unitDatavalue) {
                    if (unitDatavalue != null && unitDatavalue.length > 0) {
                        console.log("unitDatavalue: ", unitDatavalue);
                        var conModel = new sap.ui.model.json.JSONModel();
                        conModel.setData({ rows: unitDatavalue, consumedCols1: consumedCols1 });
                        // box Content table -- start
                        boxHistoryTable.setModel(conModel);
                        boxHistoryTable.bindAggregation("columns", "/consumedCols1/cols1", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        boxHistoryTable.bindRows("/rows");
                        //box Content table -- end
                        unitNumberBtn.setEnabled(true);
                    } else {
                        ServerResponse.setText("Please Select Valid Operation.");
                        unitNumberBtn.setEnabled(true);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                }
            });
            console.log("In onChangeHistory end");
        }
        // All Funtions -- End    
        layoutUnit1.createRow(boxNumberLabel, boxNumberTF, newBoxBtn, addBtn, openBtn, closeBtn, unitNumberBtn);
        layoutUnit1.createRow(unitNumberLabel, unitNumberTF, removeBtn, removeUnitBtn, "");
        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(6);
        serverResponseMLC.addContent(ServerResponse);
        BoxHistoryCell = new sap.ui.commons.layout.MatrixLayoutCell();
        BoxHistoryCell.setColSpan(6);
        layoutunitCell.addContent(layoutUnit1);
        serverResponseMLC.addContent(unitStatusDataTable);
        // Box History Table -- Start
        BoxHistoryCell.addContent(boxHistoryTable);
        layoutUnit.createRow(layoutunitCell);
        layoutUnit.createRow(serverResponseMLC);
        layoutUnit.createRow(BoxHistoryCell);
        // Box History Table -- end
        return layoutUnit;
    }
});