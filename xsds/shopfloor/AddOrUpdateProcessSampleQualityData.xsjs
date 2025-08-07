var responseBody = "";
var schemaName = "";
var cdsName = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

function getNextKey(sequenceName) {
    try {
        var conn = $.db.getConnection();
        conn.prepareStatement("SET SCHEMA \"" + schemaName + "\"").execute();
        var pstmt = null;
        pstmt = conn.prepareStatement('SELECT \"' + schemaName + '\".\"' + schemaName + '.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
        var keyValue = '';
        var rs = null;
        if (pstmt != null) {
            rs = pstmt.executeQuery();
            if (rs.next()) {
                keyValue = rs.getInteger(1);
            }
        } else {
            keyValue = 0;
        }
        rs.close();
        pstmt.close();
        return keyValue;
    } catch (exception) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Exception while getting sequence =" + sequenceName + "Exception is " + exception.message);
    }
}
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    schemaName = viewData.schemaName;
    cdsName = viewData.cdsName;
    if (body !== undefined) {
        var SamplingQualityObject = XSDS.$importEntity(schemaName, cdsName + "ProcessSamplingQualityData", {
            SampleSequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::PDSDataQCSampleId\""
            }
        });
        var SamplingQualityMappingObject = XSDS.$importEntity(schemaName, cdsName + "ProcessSamplingQualityPDSDataMapping", {});
        var SamplingQualityYCRMappingObject = XSDS.$importEntity(schemaName, cdsName + "ProcessSamplingQualityYCRDataMapping", {});
        var oEntityQualitySampleData = viewData.ProcessQualitySampleData
        var oEntityQualitySampleMappingData = viewData.ProcessQualitySampleMappingData
        var QualitySampleYCRMappingData = viewData.ProcessQualitySampleYCRMappingData
        if (viewData.ProcessQualitySampleData !== undefined && oEntityQualitySampleData !== null) {
            var oQualitySampleData = new SamplingQualityObject(oEntityQualitySampleData);
            oQualitySampleData.creation_time = new Date()
            oQualitySampleData.$save();
        }
        for (var Mapping = 0; Mapping < viewData.ProcessQualitySampleMappingData.length; Mapping++) {
            var SampleQualityMappingData = {}
            SampleQualityMappingData.creation_time = new Date()
            SampleQualityMappingData.BatchNumber = oEntityQualitySampleData.BatchNumber
            SampleQualityMappingData.ProcessStep = oEntityQualitySampleData.ProcessStep
            SampleQualityMappingData.PDSSet = oEntityQualitySampleMappingData[Mapping].PDSSet
            SampleQualityMappingData.PDSHeaders = oEntityQualitySampleMappingData[Mapping].Headers
            SampleQualityMappingData.PDSkeyValue = oEntityQualitySampleMappingData[Mapping].PDSKeyValue
            SampleQualityMappingData.PDSkeyStatus = oEntityQualitySampleData.Status
            SampleQualityMappingData.SampleId = oQualitySampleData.SampleSequenceId
            var oSampleQualityMappingDataEntity = new SamplingQualityMappingObject(SampleQualityMappingData)
            oSampleQualityMappingDataEntity.$save();
        }
        for (var YCRMapping = 0; YCRMapping < viewData.ProcessQualitySampleYCRMappingData.length; YCRMapping++) {
            var SampleQualityYCRMappingData = {}
            SampleQualityYCRMappingData.creation_time = new Date()
            SampleQualityYCRMappingData.BatchNumber = oEntityQualitySampleData.BatchNumber
            SampleQualityYCRMappingData.ProcessStep = oEntityQualitySampleData.ProcessStep
            SampleQualityYCRMappingData.YCRSet = QualitySampleYCRMappingData[YCRMapping].YCRSetName
            SampleQualityYCRMappingData.YCRkeyValue = QualitySampleYCRMappingData[YCRMapping].YCRKeyValue
            SampleQualityYCRMappingData.YCRkeyStatus = oEntityQualitySampleData.Status
            SampleQualityYCRMappingData.SampleId = oQualitySampleData.SampleSequenceId
            var oSampleQualityYCRMappingDataEntity = new SamplingQualityYCRMappingObject(SampleQualityYCRMappingData)
            oSampleQualityYCRMappingDataEntity.$save();
        }
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Process Quality Sampling Data Created Successfully " + oQualitySampleData));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Name is null or empty");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}