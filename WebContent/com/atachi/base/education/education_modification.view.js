sap.ui.jsview("com.atachi.base.education.education_modification", {
    getControllerName: function() {
        return "com.atachi.base.education.education_modification";
    },
    createContent: function(oController) {
        var educationFileType = null;
        var educationFileName = null;
        var fileLayout = new sap.ui.commons.layout.MatrixLayout();
    
        var educationModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1000px',
            columns: 1
        });
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            press: function(oControlEvent) {
                oControlEvent.getSource().getParent().close();
                videoHtml.destroy();
            }
        });
        
        // All button definations -- end
        console.log("Screen_Name : education_modification");
        var workInsName = educationKeyGlobal;
        var fileService = "/"+schemaPackName+"/xsds/designer/DownloadFileService.xsjs?WorkInsName=" + workInsName + "&ReloadCount=" + (++ReloadCount);
        var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        imageCell.removeAllContent();
        imageCell.setColSpan(5);
        var viewData1 = {};
        viewData1.EntityName = "WorkInstruction";
        viewData1.Condition = [{
            ColumnName: "WorkInstructionName",
            Value: workInsName
        }, ];
        viewData1.Projection = {
            FileType: true,
            FileName: true
        };
        
        viewData1.schemaName = schemaPackName;
        viewData1.cdsName    = cdsName;
        
        $.ajax({
            type: "POST",
            url: "/"+schemaPackName+"/xsds/education/SelectDistinctByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewData1),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(finalvalue) {
                educationFileType = finalvalue[0].FileType;
                educationFileName = finalvalue[0].FileName;
                console.log("education_modification: educationFileType :" + educationFileType);
                console.log("education_modification: educationFileName :" + educationFileName);
                if (educationFileType != null && educationFileType != '' && (educationFileType == 'image/gif' || educationFileType == 'image/jpeg' || educationFileType == 'image/png')) {
                    console.log("education_modification: In Image section");
                    var oImg = new sap.ui.commons.Image({
                        src: fileService,
                        alt: workInsName + "_" + educationFileName,
                        tooltip: 'Picture of Contact',
                        height: '455px',
                        width: '1000px'
                    });
                    imageCell.removeAllContent();
                    imageCell.addContent(oImg);
                    educationModificationLayout.removeAllRows();
                    educationModificationLayout.createRow(imageCell);
                } else if (educationFileType != null && educationFileType != '' && educationFileType == "video/mp4") {
                    console.log("education_modification: In video section");
                    videoHtml = new sap.ui.core.HTML();
                    videoHtml.setContent('<video width="1000px" height="455px" controls><source src="' + fileService + '" type="video/mp4"></video>');
                    imageCell.removeAllContent();
                    imageCell.addContent(videoHtml);
                    educationModificationLayout.removeAllRows();
                    educationModificationLayout.createRow(imageCell);
                } else if (educationFileType != null && educationFileType != '' && educationFileType != 'undefined') {
                    var html = new sap.ui.core.HTML();
                    console.log("education_modification: Other then Image and video sections: " + fileService);
                    html.setContent("<a href=" + fileService + " download='" + educationFileName + "'>Download Files</a>");
                    fileDialog = null;
                    fileDialog = new sap.ui.commons.Dialog({
                        closed: function() {
                            videoHtml.destroy();
                        }
                    });
                    fileLayout.removeAllRows();
                    fileDialog.setWidth("300px");
                    fileDialog.setHeight("200px");
                    fileDialog.addButton(buttonClose);
                    fileDialog.setDefaultButton(buttonClose);
                    fileLayout.createRow("File Name: " + educationFileName);
                    fileLayout.createRow(html);
                    fileDialog.addContent(fileLayout);
                    fileDialog.open();
                } else {
                    console.log("education_modification: In else part: ");
                    mbox("WARNING", "No File Preview Available For Selected Work Instruction", workInsName);
                }
                console.log("education_modification: After file check");
                console.log("fileDialog setDialogComponents1.");
            },
            error: function(response) {
                console.log("Request Failed==>", response);
                if (response.responseText.indexOf('<html>') == -1) console.log(JSON.stringify(response.responseText));
                else console.log("Invalid Service Name");
            },
        });
        console.log("education_modification: Done with the logic and came out from if");
        return educationModificationLayout;
    }
});