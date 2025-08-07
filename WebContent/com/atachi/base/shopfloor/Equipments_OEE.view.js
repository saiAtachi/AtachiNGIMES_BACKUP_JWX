sap.ui.jsview("com.atachi.base.shopfloor.Equipments_OEE", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Equipments_OEE";
    },
    createContent: function(oController) {
        var oFileUploader = null;
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 10,
            widths: ['250px', '250px', '250px', '180px', '0px', '100px', '100px', '100px', '90px', '80px']
        });
        var showhtml = new sap.ui.core.HTML();
        var performancehtml = new sap.ui.core.HTML();
        var Qualityhtml = new sap.ui.core.HTML();
        var OEEhtml = new sap.ui.core.HTML();
        EquipmentName = new sap.ui.commons.Label({
            text: "EquipmentName:"
        });
        equipmentNameCombo = new sap.ui.commons.DropdownBox({
            tooltip: "EquipmentName",
            editable: true,
            change: function() {
                var equipmentname = equipmentNameCombo.getValue();
                console.log("equipmentname" + equipmentname)
                if (equipmentNameCombo.getValue() == '' || equipmentNameCombo.getValue() == null || equipmentNameCombo.getValue() == undefined || equipmentNameCombo.getValue() == 'Select') {
                    refresh()
                    console.log("insid equipmentname" + equipmentname)
                } else {
                    refresh();
                    equipmentTime();
                }
            }
        });
        equipmentNameCombo.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
        EquipmentTime = new sap.ui.commons.Label({
            text: ""
        });
        var EquipmentDownTime = new sap.ui.commons.Label({
            text: "EquipmentMaintenanceTime:"
        });
        var DownTime = new sap.ui.commons.Label({
            text: "DownTime:"
        });
        var DownTimeTF = new sap.ui.commons.TextField({});
        var ProductionSpeedLb = new sap.ui.commons.Label({
            text: "ProductionSpeed In Minute:"
        });
        var ProductionSpeedTF = new sap.ui.commons.TextField({
            change: function() {
                var MaintenanceTime = EquipmentTime.getText();
                var downTime = DownTimeTF.getValue();
                if (downTime == '' || downTime == null) {
                    mbox("ERROR", "DownTime", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!downTime.match(ValidationRegex.ATA_202_NUMERIC)) {
                    DownTimeTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "DownTime", ValidationMessages.ATA_009_NUMERIC);
                    return false;
                } else if (parseInt(DownTimeTF.getValue()) > parseInt(EquipmentTime.getText())) {
                    DownTimeTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "DownTime", "Please Enter DownTime is less than MaintenanceTime ");
                    return false
                }
                var RunTime = parseInt(MaintenanceTime) - parseInt(downTime);
                var Production = ProductionSpeedTF.getValue();
                if (Production == '' || Production == null) {
                    mbox("ERROR", "ProductionSpeed", ValidationMessages.ATA_0016_EMPTY);
                    return false;
                } else if (!Production.match(ValidationRegex.ATA_202_NUMERIC)) {
                    ProductionSpeedTF.setValueState(sap.ui.core.ValueState.Error);
                    mbox("ERROR", "ProductionSpeed", ValidationMessages.ATA_009_NUMERIC);
                    return false;
                }
                var Performance = RunTime * parseInt(Production);
                console.log("Performance live ::" + Performance);
                GoodsCountTF.setValue(Performance)
                DownTimeTF.setEditable(false)
            }
        });
        var GoodsCountLb = new sap.ui.commons.Label({
            text: "GoodsCount:"
        });
        var GoodsCountTF = new sap.ui.commons.TextField({
            editable: false,
        });
        var ActualGoodsLb = new sap.ui.commons.Label({
            text: "ActualGoods:"
        });
        var ActualGoodsTF = new sap.ui.commons.TextField({});
        var RejectedGoodsLb = new sap.ui.commons.Label({
            text: "RejectedGoods:"
        });
        var RejectedGoodsTF = new sap.ui.commons.TextField({});
        var continuecheckflag = false;
        equipment()

        function equipment() {
            var viewData = {};
            viewData.EntityName = "Equipment";
            viewData.Condition = {};
            viewData.Projection = {
                EquipmentName: true,
                EquipmentId: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            equipmentNameModel = new sap.ui.model.json.JSONModel();
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    equipmentNameModel.setData({
                        equipmentNameValues: data
                    });
                    var result = data;
                    for (var indexEQP = 0; indexEQP < result.length; indexEQP++) {
                        equipmentNameCombo.addItem(new sap.ui.core.ListItem({
                            text: result[indexEQP].EquipmentName
                        }));
                    }
                    try {
                        equipmentNameCombo.fireChange();
                    } catch (exception) {
                        console.log("Ignore this Message=" + exception.message);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function refresh() {
            EquipmentTime.setText("");
            GoodsCountTF.setValue("");
            ActualGoodsTF.setValue("");
            ActualGoodsTF.setValueState(sap.ui.core.ValueState.None);
            DownTimeTF.setValue("");
            DownTimeTF.setValueState(sap.ui.core.ValueState.None);
            DownTimeTF.setEditable(true)
            RejectedGoodsTF.setValue("");
            RejectedGoodsTF.setValueState(sap.ui.core.ValueState.None);
            ProductionSpeedTF.setValue("");
            ProductionSpeedTF.setValueState(sap.ui.core.ValueState.None);
            showhtml.setContent("");
            performancehtml.setContent("");
            Qualityhtml.setContent("");
            OEEhtml.setContent("");
        }

        function equipmentTime() {
            var EquipmentName = equipmentNameCombo.getValue();
            console.log("EquipmentName" + EquipmentName)
            var viewData = {};
            viewData.EntityName = "EquipmentMaintenanceLog";
            viewData.Condition = [{
                ColumnName: "EquipmentObj",
                Value: EquipmentName
            }] //{ColumnName : "AttributeValues",Value : "%"+partIdCombo.getValue()+"%",ConType:"like"}]
            viewData.OrderBy = [{
                ColumnName: "EquipmentLogId",
                Desc: true
            }];
            viewData.Projection = {
                Duration: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                async: false,
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(dataval) {
                    if (dataval.length > 0) {
                        var Duration = dataval[0].Duration.split("M")[0];
                        console.log("Duration" + Duration);
                        var DurationTime = Duration.split("H:")[0];
                        var HoursToMinutes = DurationTime * 60;
                        console.log("HoursToMinutes :: " + HoursToMinutes);
                        var minute = Duration.split("H:")[1];
                        var DurationMinutes = parseInt(HoursToMinutes) + parseInt(minute);
                        console.log("DurationTime ::" + DurationTime + "minute ::" + minute);
                        if (Duration != null || Duration != "") {
                            console.log("Duration" + Duration);
                            EquipmentTime.setText(DurationMinutes);
                        } else {
                            mbox("INFO", "Equipment", "Selected Equipment " + EquipmentName + "Maintaince Time Is Null")
                        }
                    } else {
                        mbox("INFO", "Equipment", "Selected Equipment :" + EquipmentName + " Maintaince Time Is Null")
                        EquipmentTime.setText("");
                        return false;
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var TestSpeedometerButton = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            width: "80px",
            height: "35px",
            icon: "images/OEE.png",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            press: function() {
                if (validation()) {
                    var MaintenanceTime = EquipmentTime.getText();
                    console.log("MaintenanceTime " + MaintenanceTime);
                    var downTime = DownTimeTF.getValue();
                    console.log("downTime " + downTime);
                    var RunTime = parseInt(MaintenanceTime) - parseInt(downTime);
                    var Availabilitynumber = RunTime / parseInt(MaintenanceTime);
                    var Availabilitynum = Availabilitynumber * 100;
                    console.log("RunTime :: " + RunTime);
                    var Availability = Availabilitynum.toFixed(2);
                    console.log("Availability :: " + Availability);
                    showhtml.setContent('<div>' + '<object width="400px" height="240px" type="text/html" data="Availability.html?Availability=' + Availability + '">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>');
                    var Performance = RunTime * parseInt(ProductionSpeedTF.getValue());
                    console.log("Performance ::" + Performance);
                    GoodsCountTF.setValue(Performance)
                    var ActualGoods = parseInt(ActualGoodsTF.getValue());
                    var perfomancecountnumber = ActualGoods / Performance;
                    var perfomancecountnum = perfomancecountnumber * 100;
                    var perfomancecount = perfomancecountnum.toFixed(2);
                    console.log("perfomancecount" + perfomancecount);
                    performancehtml.setContent('<div>' + '<object width="400px" height="240px" type="text/html" data="Performance.html?Performance=' + perfomancecount + '">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>');
                    var Rejected = parseInt(RejectedGoodsTF.getValue());
                    var GoodProduct = ActualGoods - Rejected;
                    var QualityCountnumber = GoodProduct / ActualGoods;
                    var QualityCountnum = QualityCountnumber * 100;
                    var QualityCount = QualityCountnum.toFixed(2);
                    Qualityhtml.setContent('<div>' + '<object width="400px" height="240px" type="text/html" data="Quality.html?Quality=' + QualityCount + '">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>');
                    var OEENumber = (Availabilitynumber * perfomancecountnumber * QualityCountnumber) * 100;
                    var OEE = OEENumber.toFixed(2);
                    OEEhtml.setContent('<div>' + '<object width="400px" height="240px" type="text/html" data="OEE.html?OEE=' + OEE + '">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>');
                }
            }
        });
        var myhtml = new sap.ui.core.HTML();
        myhtml.setContent('<div>' + '<object width="400px" height="300px" type="text/html" data="index1.html" name="uploadHTML">' + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>');

        function validation() {
            if (equipmentNameCombo.getValue() == '' || equipmentNameCombo.getValue() == null || equipmentNameCombo.getValue() == undefined || equipmentNameCombo.getValue() == 'Select') {
                mbox("ERROR", "EquipmentName", "Please Select EquipmentName ");
                return false;
            } else if (EquipmentTime.getText() == '' || EquipmentTime.getText() == null) {
                mbox("ERROR", "EquipmentTime", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (DownTimeTF.getValue() == '' || DownTimeTF.getValue() == null) {
                mbox("ERROR", "DownTime", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!(DownTimeTF.getValue()).match(ValidationRegex.ATA_202_NUMERIC)) {
                DownTimeTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "DownTime", ValidationMessages.ATA_009_NUMERIC);
                return false;
            } else if (ProductionSpeedTF.getValue() == '' || ProductionSpeedTF.getValue() == null) {
                mbox("ERROR", "Production Speed", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!(ProductionSpeedTF.getValue()).match(ValidationRegex.ATA_202_NUMERIC)) {
                ProductionSpeedTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Production Speed", ValidationMessages.ATA_009_NUMERIC);
                return false;
            } else if (GoodsCountTF.getValue() == '' || GoodsCountTF.getValue() == null) {
                mbox("ERROR", "GoodCounts", ValidationMessages.ATA_0016_EMPTY);
                return false
            } else if (ActualGoodsTF.getValue() == '' || ActualGoodsTF.getValue() == null) {
                mbox("ERROR", "ActualGoods", ValidationMessages.ATA_0016_EMPTY);
                return false
            } else if (!(ActualGoodsTF.getValue()).match(ValidationRegex.ATA_202_NUMERIC)) {
                ActualGoodsTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "ActualGoods", ValidationMessages.ATA_009_NUMERIC);
                return false
            } else if (parseInt(ActualGoodsTF.getValue()) > parseInt(GoodsCountTF.getValue())) {
                ActualGoodsTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "ActualGoods", "Please Enter ActualGoods is less than GoodsCount ");
                return false
            } else if (RejectedGoodsTF.getValue() == '' || RejectedGoodsTF.getValue() == null) {
                mbox("ERROR", "Rejected Goods ", ValidationMessages.ATA_0016_EMPTY);
                return false;
            } else if (!(RejectedGoodsTF.getValue()).match(ValidationRegex.ATA_202_NUMERIC)) {
                RejectedGoodsTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "Rejected Goods ", ValidationMessages.ATA_009_NUMERIC);
                return false;
            } else if (parseInt(RejectedGoodsTF.getValue()) > parseInt(ActualGoodsTF.getValue())) {
                RejectedGoodsTF.setValueState(sap.ui.core.ValueState.Error);
                mbox("ERROR", "RejectedGoods", "Please enter RejectedGoods is less than ActualGoods ");
                return false
            } else return true;
        }
        var sopMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        var uploadMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        layoutUnit.createRow(EquipmentName, equipmentNameCombo, GoodsCountLb, GoodsCountTF);
        layoutUnit.createRow(EquipmentDownTime, EquipmentTime, ActualGoodsLb, ActualGoodsTF);
        layoutUnit.createRow(DownTime, DownTimeTF, RejectedGoodsLb, RejectedGoodsTF);
        layoutUnit.createRow(ProductionSpeedLb, ProductionSpeedTF);
        layoutUnit.createRow('', TestSpeedometerButton);
        layoutUnit.createRow(showhtml, performancehtml, Qualityhtml);
        layoutUnit.createRow('', OEEhtml);
        return layoutUnit;
    }
});