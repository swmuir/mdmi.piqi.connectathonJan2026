package mdmi.pqiq.connectathon.test;

import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.TestInstance;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ArgumentsSource;
import org.mdmi.gettingstarted.tests.utils.BaseTransformationTest;
import org.mdmi.gettingstarted.tests.utils.DocumentArgumentsProvider;


@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class PiqiTest extends BaseTransformationTest {


	@DisplayName("Transform each CDA file to FHIR")
    @ParameterizedTest(name = "Testing file: {0}")
    @ArgumentsSource(DocumentArgumentsProvider.class)
    void testTransformation(String documentPath) throws Exception {
       assertTrue(   runTransformation(
            "CDAR2.ContinuityOfCareDocument",
            "PIQI.PIQIUSCDI",
            documentPath,
            "json"
        ));
    }

}
